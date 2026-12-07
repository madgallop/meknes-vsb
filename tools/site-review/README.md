# Site review tool

A small local page for checking proposed site locations one at a time before they go into the presentation map.

## Open it
In Terminal:

    cd ~/Projects/meknes-vsb/tools/site-review
    python3 -m http.server 8001

Then open http://localhost:8001. (Double-clicking the file won't load the reference maps.)

## Review
The list on the left is grouped: **Proposed** (I found a source that places the site), **No location yet** (you place these or skip them), **Later**, **Done**. For each site:

- **A**: approve what's shown (or save your edits)
- **D**: draw an outline with as many corners as you want. Click around the site; double-click, press Enter, or click the first corner to finish. Backspace undoes the last corner.
- **Shift+D**: add another part to the same site (for sites in several pieces, like Marjane)
- **E**: edit. Drag the white corners to move them, drag (or click) the small handles between corners to add a corner, right-click a corner to delete it. **Delete** removes the outline.
- **R**: quick rectangle (click two opposite corners)
- **P**: place or move the point
- **L**: decide later · **X**: reject / can't locate · **↑ ↓**: move through the list · **Esc**: cancel an edit

Use the **Reference map** menu to lay Mechkouri's maps over the imagery while you check. Your decisions save automatically in the browser. Use **Export review log** to back them up, or to move them to another browser.

## Older imagery
The **Imagery** menu switches the basemap to Esri's archive (World Imagery Wayback). The capture date of what you're looking at shows in lime next to the menu and updates as you pan. **The oldest Esri imagery over Meknes is a WorldView-2 scene from 12 Sept 2012**, so there is nothing from 2004 or 2011 here.

For 2004 and 2011, use Google Earth Pro's historical imagery (clock icon) and bring your traces in:
1. In Google Earth Pro, set the date slider to the year you want.
2. Draw a polygon (Add → Polygon) around the site's largest extent. Name it with the site name, optionally plus the year, e.g. `Nzala Raddaya 2004` or `bougraa 2005`. Add a point (Add → Placemark) with the same name if you want to set the point yourself.
3. Put all your shapes in one folder, right-click it → **Save Place As… → Kml** (not Kmz).
4. Here, click **Import KML from Google Earth…**. Shapes whose names match a site are saved to that site as *edited*, with the source recorded as "traced by reviewer in Google Earth Pro". If you import a file with one shape that matches no name, it loads onto the site you have selected so you can adjust it and press A.

## Export
**Export GeoJSON** downloads `sites_points.geojson` and `sites_polygons.geojson` with approved and edited sites only. Each feature carries `id`, `name`, `role`, `outcome`, `case_study`, `review` (approved/edited), `confidence`, `source`, `note` and `reviewed` (date). Move both files into `site/data/`; the presentation loads them on reload.

## Where the proposals come from
`proposals.js` is generated; don't edit it by hand.

| Site | Method | Expected accuracy |
|---|---|---|
| El Bassatine, Al Amal | Purple areas traced automatically from Mechkouri et al. 2011, carte 8 (p. 71). The map has a Lambert Nord Maroc grid (Merchich datum); fitted to 4 grid crosses, residual < 5 m; converted to WGS84. | The georeferencing is tight. The outline is only as good as the original cartographer's. |
| Marjane (7 pieces) | Same method, carte 6 (p. 62). | Same. |
| Génie, Bougrâa, Douar Jbala | Purple dots on carte 7 (p. 68), a topo map with no grid. Placed using the scale bar and the Agdal basin as anchor. Rectangles are a placeholder 300 × 300 m, not the real extent. | ±200–400 m. Bougrâa and Douar Jbala sit on the map's cropped east edge, so they may lie further east. |
| Riad Ouislane, Riad Zitoune, Zitoune II, Annaim | No proposal: only a hint ring (district label or nearby site), shown in yellow. | Not a location. |
| All others | Nothing found that places them. | n/a |
