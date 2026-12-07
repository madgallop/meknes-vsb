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
