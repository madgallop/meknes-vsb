# Update notes — 10 December 2026

## Visual / story changes
- Retained the dark charcoal visual system and lime-green settlement evidence color.
- Kept the existing warm-amber glow for documented 2004 VSB contract locations, visually distinct from settlement evidence.
- Replaced the unverified three-polygon background on the pre-Marjane summary slide with the uploaded historical map scan and a new point layer.
- Added pink and orange legend entries matching the scan's distinction between large bidonville neighborhoods and small pockets.

## Georeferencing and digitizing
- Expanded `tools/georef.html` with image upload, persistent browser storage for uploaded scans, three control-point / corner-adjustment / point-digitizing modes, editable point names and classes, draggable points, and GeoJSON export.
- Added `data/historic_maps.json` so georeferenced raster overlays can be registered without editing `js/app.js`.
- Added `data/bidonvilles_pre_marjane.geojson` as the data target for the new digitized points.
- Added the uploaded scan to `img/historic/`; the original full scan is preserved as `bidonvilles_pre_marjane_source.png`, and the tool uses a map-area crop without the bottom legend margin.
- Added a shortcut to the georeferencing tool from the presentation.

## Research / accuracy notes
- The pre-Marjane overlay corners are only a rough starting placement. Georeference it using at least four well-distributed ground-control pairs before relying on the point coordinates.
- The digitized features are points, not settlement boundaries. The initial GeoJSON is intentionally empty until the user marks the settlements.
- The supplied scan is only 413 pixels wide. Use a higher-resolution original if available before making fine-grained spatial claims.
- The existing 17 VSB contract-location markers are documented contract locations, not a verified exhaustive list of every 2004 participant.

## Files most likely to change during your workflow
- `tools/georef.html` — tool UI and behavior
- `data/historic_maps.json` — saved georeferencing coordinates / raster registrations
- `data/bidonvilles_pre_marjane.geojson` — digitized historic settlement points
- `img/historic/bidonvilles_pre_marjane.png` — map scan used by the site
