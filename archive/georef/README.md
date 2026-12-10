# Georeferenced historic maps

Both maps are fit with an affine transform (lon, Web Mercator y) to ground control points (GCPs) picked by eye against Esri World Imagery (2020s). The site places the cropped image (`site/img/historic/`) using the four corner coordinates below.

These are approximate. The surveys are hand-drawn, so expect local errors of 50–150 m away from the control points. Do not measure areas from them.

## meknes_1912.png
Source: 1:50,000 sheet, "d'après le Commandant Le Vallois, le Capitaine Larras et R. de Flotte de Roquevaire". TODO: atlas title, date, archive/URL.
Crop of original (px): x 230–1262, y 20–1060 (drops neighbouring sheet, paper tape strip and legend).

| GCP | Map px | Feature | Lon | Lat | Residual |
|---|---|---|---|---|---|
| 1 | 375, 252 | Bab Berdaine, north tip of medina | -5.56881 | 33.90108 | 20 m |
| 2 | 415, 428 | Place el-Hedim (centre) | -5.56586 | 33.89317 | 48 m |
| 3 | 490, 654 | Agdal basin / Sahrij Swani (centre) | -5.56005 | 33.88167 | 24 m |
| 4 | 827, 627 | SE end of Dar el-Makhzen strip (B. el-Khedra) | -5.54306 | 33.88199 | 4 m |
| 5 | 465, 272 | Bab Tizimi, NE medina wall at river | -5.56395 | 33.89997 | 12 m |

Corners (TL, TR, BR, BL): [-5.577886, 33.912722], [-5.524736, 33.909169], [-5.517685, 33.859989], [-5.570835, 33.863544]

## meknes_prost.png
Source: Protectorate-era plan of Meknes (legend: quartiers indigènes, quartiers européens, commerce/habitation, plaisance, cimetières; 1 Palais du Sultan, 2 Jardins d'essais, 3 Sports, 4 Université). TODO: author, date, archive/URL. Low resolution (448×540).
Crop of original (px): x 18–438, y 18–470.

| GCP | Map px | Feature | Lon | Lat | Residual |
|---|---|---|---|---|---|
| 1 | 147, 333 | Agdal basin / Sahrij Swani | -5.56005 | 33.88167 | 31 m |
| 2 | 200, 297 | NW end of Dar el-Makhzen strip | -5.55344 | 33.88504 | 12 m |
| 3 | 280, 330 | SE end of Dar el-Makhzen strip | -5.54306 | 33.88199 | 34 m |
| 4 | 78, 122 | North tip of medina | -5.56881 | 33.90108 | 9 m |
| 5 | 430, 184 | Railway line, east edge (N–S control only) | -5.52395 | 33.89699 | 14 m |

Corners (TL, TR, BR, BL): [-5.576456, 33.910777], [-5.522870, 33.912689], [-5.523007, 33.869683], [-5.576593, 33.867769]

## 1942 US Army Map Service, Plan de Meknès (G.S.G.S. 4241), 1:10,000
Source: Princeton University Library, https://arks.princeton.edu/ark:/88435/x346d568b (public, downloadable).
Control: graticule lines in grads (lon west of Paris, lat), traced automatically; affine fit, residual ~1 m.
Datum: map is on Merchich / Clarke 1880. Shifted +149 m E, -342 m N to match Esri imagery, checked on the Agdal reservoir and Jardin des Sultans walls (~10 m).

## c. 1918 Service Topographique du Maroc, Meknès (after Prost), ca. 1:30,000
Source: BnF GeD-7428 (screenshot copy, 1024 px). Schematic plan; similarity fit on medina, Jardin des Sultanes, Agdal reservoir. Residuals 40-80 m.

## 1982 Division de la Cartographie, Plan urbain de Meknès, 1:10,000
Source: UNESCO WHC document 100887 (790 px preview). Similarity fit on medina centroid (from the 1942 map) and Agdal reservoir. ~15 m/px; accuracy ~50-100 m. Coloured zones are the World Heritage overlay, not 1982 land use.
