#!/usr/bin/env python3
"""Local development server for the Meknes VSB site, with safe project-file saves.

Run from the site folder:
    python3 save_server.py

Then open http://localhost:8000/ . The georeferencing tool POSTs its GeoJSON,
map registration, and optional uploaded image to /__save. Only the project's
data/ and img/historic/ output locations are writable.
"""
from __future__ import annotations

import base64
import binascii
import json
import os
import re
import tempfile
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path, PurePosixPath
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = int(os.environ.get("PORT", "8000"))
MAX_REQUEST_BYTES = 40 * 1024 * 1024
MAX_IMAGE_BYTES = 28 * 1024 * 1024

DATA_ALLOWED_EXACT = {"historic_maps.json", "bidonvilles_pre_marjane.geojson"}
IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp"}


def json_bytes(value: object) -> bytes:
    return json.dumps(value, ensure_ascii=False, indent=2).encode("utf-8")


class MeknesHandler(SimpleHTTPRequestHandler):
    server_version = "MeknesLocalSave/1.0"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def _send_json(self, status: int, value: object) -> None:
        data = json_bytes(value)
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if urlparse(self.path).path == "/__save_status":
            self._send_json(200, {"ok": True, "root": str(ROOT), "save_endpoint": "/__save"})
            return
        return super().do_GET()

    def _check_local_request(self) -> bool:
        # The helper is intended only for a local project opened from localhost.
        if self.client_address[0] not in ("127.0.0.1", "::1"):
            return False
        origin = self.headers.get("Origin")
        if origin:
            parsed = urlparse(origin)
            if parsed.hostname not in ("localhost", "127.0.0.1", "::1"):
                return False
            if parsed.port not in (None, PORT):
                return False
        return True

    @staticmethod
    def _target_for(relative: str) -> tuple[Path, str]:
        if not isinstance(relative, str) or not relative or "\\" in relative:
            raise ValueError("Invalid output path.")
        pure = PurePosixPath(relative)
        if pure.is_absolute() or any(part in ("", ".", "..") for part in pure.parts):
            raise ValueError("Output path must stay inside the project folder.")

        if pure.parts[0] == "data":
            if len(pure.parts) != 2:
                raise ValueError("Only files directly inside data/ can be saved.")
            filename = pure.parts[1]
            allowed = filename in DATA_ALLOWED_EXACT or bool(
                re.fullmatch(r"[a-z0-9_-]+_points\.geojson", filename)
            )
            if not allowed or Path(filename).suffix.lower() not in (".json", ".geojson"):
                raise ValueError("Only historic_maps.json and approved point GeoJSON files can be written to data/.")
            target = ROOT / "data" / filename
            kind = "json"
        elif pure.parts[0] == "img":
            if len(pure.parts) != 3 or pure.parts[1] != "historic":
                raise ValueError("Historic images must be saved directly inside img/historic/.")
            image_name = pure.parts[2]
            if not re.fullmatch(r"[a-zA-Z0-9._-]+", image_name):
                raise ValueError("Invalid historic image filename.")
            if Path(image_name).suffix.lower() not in IMAGE_EXTENSIONS:
                raise ValueError("Historic images must be PNG, JPG, JPEG, or WebP.")
            target = ROOT / "img" / "historic" / image_name
            kind = "image"
        else:
            raise ValueError("Only data/ and img/historic/ can be written.")

        resolved = target.resolve()
        if ROOT not in resolved.parents:
            raise ValueError("Output path is outside the project folder.")
        return resolved, kind

    def do_POST(self):
        if urlparse(self.path).path != "/__save":
            self._send_json(404, {"ok": False, "error": "Unknown save endpoint."})
            return
        if not self._check_local_request():
            self._send_json(403, {"ok": False, "error": "This save endpoint only accepts local browser requests."})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = 0
        if length <= 0 or length > MAX_REQUEST_BYTES:
            self._send_json(413, {"ok": False, "error": "Save request is empty or too large (40 MB limit)."})
            return
        if "application/json" not in self.headers.get("Content-Type", ""):
            self._send_json(415, {"ok": False, "error": "Expected an application/json save request."})
            return

        try:
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
            files = payload.get("files") if isinstance(payload, dict) else None
            if not isinstance(files, list) or not files or len(files) > 5:
                raise ValueError("A save must contain between one and five files.")

            saved = []
            for item in files:
                if not isinstance(item, dict):
                    raise ValueError("Invalid file entry.")
                target, kind = self._target_for(item.get("path"))
                encoding = item.get("encoding")
                content = item.get("content")
                if not isinstance(content, str):
                    raise ValueError("File content must be text or base64 text.")

                if kind == "image":
                    if encoding != "base64":
                        raise ValueError("Image files must use base64 encoding.")
                    try:
                        raw = base64.b64decode(content, validate=True)
                    except (binascii.Error, ValueError):
                        raise ValueError("The uploaded image data is not valid base64.")
                    if not raw or len(raw) > MAX_IMAGE_BYTES:
                        raise ValueError("The image is empty or exceeds the 30 MB image limit.")
                else:
                    if encoding != "utf-8":
                        raise ValueError("GeoJSON and configuration files must use UTF-8 text.")
                    raw = content.encode("utf-8")
                    try:
                        parsed = json.loads(content)
                    except json.JSONDecodeError as exc:
                        raise ValueError(f"{target.name} is not valid JSON: {exc.msg}.")
                    if target.suffix == ".geojson" and (
                        not isinstance(parsed, dict) or parsed.get("type") != "FeatureCollection"
                    ):
                        raise ValueError(f"{target.name} must be a GeoJSON FeatureCollection.")
                    if target.name == "historic_maps.json" and (
                        not isinstance(parsed, dict) or not isinstance(parsed.get("maps"), dict)
                    ):
                        raise ValueError("historic_maps.json must contain a maps object.")

                target.parent.mkdir(parents=True, exist_ok=True)
                # Atomic replacement prevents partially-written files if the browser disconnects.
                fd, temp_name = tempfile.mkstemp(prefix=target.name + ".", suffix=".tmp", dir=str(target.parent))
                try:
                    with os.fdopen(fd, "wb") as handle:
                        handle.write(raw)
                        handle.flush()
                        os.fsync(handle.fileno())
                    os.replace(temp_name, target)
                finally:
                    if os.path.exists(temp_name):
                        os.unlink(temp_name)
                saved.append(str(target.relative_to(ROOT)).replace(os.sep, "/"))

            self._send_json(200, {"ok": True, "saved": saved, "message": "Project data saved."})
        except (ValueError, UnicodeDecodeError, json.JSONDecodeError) as exc:
            self._send_json(400, {"ok": False, "error": str(exc)})
        except Exception as exc:  # Keep unexpected local filesystem errors visible to the user.
            self._send_json(500, {"ok": False, "error": f"Could not write project files: {exc}"})


def main() -> None:
    httpd = ThreadingHTTPServer((HOST, PORT), MeknesHandler)
    print(f"Meknes VSB site: http://localhost:{PORT}/")
    print(f"Georeferencing tool: http://localhost:{PORT}/tools/georef.html")
    print(f"Project save root: {ROOT}")
    print("Press Ctrl+C to stop the server.")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\\nStopping local site server.")
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
