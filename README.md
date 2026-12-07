# Meknes VSB: Earth Engine analysis

Spatial analysis for the Villes Sans Bidonvilles (VSB) investigation in Meknes.

**Working question:** Meknes was promoted as Morocco's first slum-free city but was
never declared slum-free (UN-Habitat 2011, Annex 2). Where did its bidonvilles go?

## Folder

```
meknes-vsb/
  gee/
    01_city_expansion.js      city-scale growth: GHSL 1975-2020, Dynamic World 2016-2025
    02_landsat_composites.js  annual Landsat composites 1985-2025, timelapse + key-year GeoTIFFs
    03_site_timeseries.js     per-site time series (Landsat, Sentinel-2, Dynamic World) -> one CSV
  data/
    sites_attributes.csv      every site with attributes from the sources (no coordinates yet)
  archive/
    sources.csv, quotes.csv, media.csv, media/   source archive (see archive/README.md)
```

## Workflow

1. **Georeference the scanned maps in QGIS** (Georeferencer):
   - "Sites d'accueil du projet VSB": has projected grid labels (e.g. 362000-370000).
     Likely Merchich / Nord Maroc, EPSG:26191. Use the grid ticks as control points.
   - "Bidonvilles existants après l'opération Marjane": use the airfield, rail line and roads.
   - Hanchane & El Khazzan Fig. 9: use the rail line, airfield and medina outline.
2. **Digitize each site as a polygon** in a layer in EPSG:4326. Use the `id` and
   `name` values from `data/sites_attributes.csv` and join the CSV to the layer.
   Shapefile field names must be 10 characters or fewer; the CSV columns already are.
   Set `loc_conf` for each site:
   - `documented`: location shown on a dated map or named in a source
   - `imagery`: located from Google Earth / satellite imagery
   - `approximate`: general area only
3. **Upload to Earth Engine**: export the layer as a zipped shapefile, then in the
   Code Editor: Assets > New > Shape files. Name it `meknes_vsb_sites`.
4. **Run the scripts** in the Code Editor:
   - 01 and 02 work right away (they only use the study-area box).
   - 03 needs your asset: set `SITES_ASSET` at the top.
   - Go to the Tasks tab to start the exports. Files land in Google Drive under
     `meknes_vsb_gee/`.
5. **Pre-2016 structure counts**: in Google Earth Pro, count structures in Nzala
   Raddaya (and any other site) for each historical image date you have. Record them
   as `site, date, count, imagery_source`. Faster: a QGIS point layer with one point per
   roof and a `date_img` field; counts then come from a simple group-by.

## What each dataset can and cannot show

| Dataset | Years | Resolution | Use it for | Don't use it for |
|---|---|---|---|---|
| GHSL built surface | 1975-2020 (5-year epochs) | 100 m | Direction and timing of city growth | Anything inside a single neighborhood |
| Landsat 5/7/8/9 | 1985-2025 | 30 m | Timelapse; large clearances as jumps in brightness/NDBI | Counting shacks |
| Sentinel-2 | 2017-2025 | 10 m | Recent change within larger sites | Pre-2017 events |
| Dynamic World | 2016-2025 | 10 m | Recent new building at site edges | Pre-2016; small sites (noisy) |
| Open Buildings Temporal | — | — | **Does not cover Morocco** | — |
| Google Earth historical | varies (good from 2004) | about 0.5 m | Before/after pairs; hand counts; geolocation | Redistributing as map tiles (licensing) |

## Evidence rules for the project

- Tag every date and location with its source and confidence.
- Satellite indices show **that** something changed, not **why**. Pair each claim
  with a dated document or an image pair.
- Do not claim that specific families moved from one site to another; no source shows
  that. What can be shown: Nzala Raddaya grew while central bidonvilles were cleared, and
  Mechkouri (2011) and Agudal (2025) document both slippage and anticipatory settlement.

## Open questions

- Source report for the 2005/2006 "Mazila slum clearance" image pair.
- What "Al Amal" on the receiving-sites map corresponds to.
- Date of Nzala Raddaya's 2009 annexation, and the Arabic article's publication date.
- Exact locations of Mazilla, Génie and Bougrâa.
