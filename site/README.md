# Promised Slum-Free: website / presentation shell

Click-through slides over a map. Works as the class presentation and as the web portfolio piece.

## Open it

- **Quick look:** double-click `index.html`. Slides, map and imagery work, but your data
  files won't load from a double-clicked file (browser security). The map shows two
  demo points read from Mechkouri's carte 8.
- **With your data:** in Terminal:
  ```
  cd ~/Projects/meknes-vsb/site
  python3 -m http.server 8000
  ```
  then open http://localhost:8000

Needs internet (map imagery, fonts, MapLibre).

## Present

| Key | Action |
|---|---|
| → / space / PageDown | next (works with most presentation clickers) |
| ← / PageUp | previous |
| F | fullscreen |
| N | speaker notes (timings included) |
| ? | help |

Click a year on the bottom timeline to jump there. `index.html#9` opens slide 9.

## Edit

- **Text:** `js/slides.js`. Each slide has `html`, `notes` and a `map` setting
  (center, zoom, color or black-and-white, which site ids to show, which perimeter years).
  Search for `TODO` to find placeholders.
- **Colors and type:** top of `css/style.css`.

## Add your data (`data/`)

Export from QGIS as GeoJSON, CRS **EPSG:4326**:

| File | What | Needed fields |
|---|---|---|
| `data/sites_polygons.geojson` | traced site outlines | `id` (or `Name`), plus the joined `role`, `outcome` |
| `data/sites_points.geojson` | one point per site | same |
| `data/perimeter.geojson` | urban perimeter line(s) | `year` (e.g. 2004, 2009) |

Colors come from `role` / `outcome`:
- cleared or partly cleared → pale lime, dashed
- resettlement → purple
- informal growth / still informal → lime
- upgraded in place → thin grey

The QGIS join prefix `sites_attributes_` is stripped automatically.

## Add images (`img/`)

Before/after sliders look for these files (grayscale is applied automatically):

- `img/bougraa_2005.jpg`, `img/bougraa_2008.jpg`
- `img/nzala_2004.jpg`, `img/nzala_latest.jpg`

Same camera view for each pair. Change names or years in `js/slides.js` (`compare:`).
Update the imagery credit line on each slider.


## Georeference and digitize historical maps

Open `tools/georef.html` from the site (or use the **Georeference & digitize** link in the presentation). Run the site with the project's save server (it serves the site and lets the tool write files straight into the project):

```bash
cd /path/to/site
python3 save_server.py
```

Then visit `http://localhost:8000/tools/georef.html`. (`python3 -m http.server` also serves the site, but the tool can't save with it.)

1. Choose **Pre-Marjane bidonvilles · historic map scan** or upload another historic image. Uploaded image files are stored in this browser with IndexedDB.
2. In **Align (GCPs)**, click at least four recognizable, well-spread locations on the scan and then click the same locations on the satellite imagery. Use **Corners** for small manual corrections. The initial pre-Marjane placement is only a rough starting position; it is not a finished georeference.
3. In **Digitize points**, click the center of each settlement visible on the aligned scan. Preserve the source-map legend: pink = large bidonville neighborhoods; orange = small bidonville pockets. Edit names and categories in the list. These are approximate point locations, not settlement polygons.
4. Click **Save directly into project**. With `save_server.py` running, this writes `data/historic_maps.json`, the points GeoJSON and any uploaded scan into the project, and re-reads the saved `historic_maps.json` first so it never overwrites other maps' alignments. Without the save server, the tool falls back to a folder picker (choose the `site` folder itself, not `data`) or to downloads you move into `site/data/` by hand. Then hard-refresh the presentation.

The presentation reads `data/historic_maps.json` at startup, so the registration exported by the tool updates the image overlay without editing `js/app.js`. The 1992/Marjane slide displays the historical scan and the digitized points. The source scan supplied with this version is low resolution (413 px wide); use a higher-resolution scan if you can obtain one, especially before making fine-grained location claims.
