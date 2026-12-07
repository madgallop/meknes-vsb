/**** 01_city_expansion.js ***************************************************
 * Meknes VSB investigation: city-scale context
 *
 * Question: where and when did Meknes's built-up area grow, 1975-2025?
 * Provides the "the city kept expanding outward" baseline for the story.
 *
 * Layers
 *   1. GHSL built-up surface (JRC, 100 m, 5-year epochs 1975-2020)
 *      -> "first built" epoch map + built area per epoch
 *   2. Dynamic World "built" class (10 m, 2016-2025), annual mode
 *
 * What this CAN show:  urban extent growth, new subdivisions, direction of
 *                      growth (Ouislane, Toulal, Dkhissa), large clearances.
 * What it CANNOT show: individual shacks or demolitions inside a settlement.
 *                      Use Google Earth historical imagery for that.
 *
 * Paste into the Earth Engine Code Editor and press Run.
 ****************************************************************************/

// ---------------------------------------------------------------- CONFIG --
// Study area: approximate box around the Meknes agglomeration, including
// Toulal (W), Ouislane and Dkhissa (NE/E) and the air base (SE).
// Adjust after you digitize the sites.
var AOI = ee.Geometry.Rectangle([-5.70, 33.82, -5.40, 34.00]);

// A GHSL cell counts as "built" when built surface exceeds this many m²
// (cells are 100 m x 100 m = 10,000 m², so 1000 = 10% built).
var BUILT_THRESHOLD_M2 = 1000;

var EXPORT_FOLDER = 'meknes_vsb_gee';

// ------------------------------------------------------ 1. GHSL epochs ---
var EPOCHS = [1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020];

var ghsl = ee.ImageCollection(EPOCHS.map(function (y) {
  var img = ee.Image('JRC/GHSL/P2023A/GHS_BUILT_S/' + y).select('built_surface');
  return img.set('epoch', y);
}));

// Earliest epoch in which each cell is built.
var firstBuilt = ghsl.map(function (img) {
  var epoch = ee.Number(img.get('epoch'));
  return img.gt(BUILT_THRESHOLD_M2)
            .selfMask()
            .multiply(epoch)
            .rename('first_built')
            .toInt16();
}).min().clip(AOI);

// Built area (km²) per epoch, inside the AOI.
var builtArea = ee.FeatureCollection(ghsl.map(function (img) {
  var km2 = img.reduceRegion({
    reducer: ee.Reducer.sum(),
    geometry: AOI,
    scale: 100,
    maxPixels: 1e9
  }).getNumber('built_surface').divide(1e6);
  return ee.Feature(null, {epoch: img.get('epoch'), built_km2: km2});
}));

print('GHSL built surface (km²) per epoch', builtArea);
print(ui.Chart.feature.byFeature(builtArea, 'epoch', 'built_km2')
  .setChartType('LineChart')
  .setOptions({title: 'Built surface in study area (GHSL)',
               hAxis: {title: 'Epoch', format: '####'},
               vAxis: {title: 'km²'}, pointSize: 4, legend: 'none'}));

// ------------------------------------------- 2. Dynamic World (2016+) ---
var dw = ee.ImageCollection('GOOGLE/DYNAMICWORLD/V1').filterBounds(AOI);
var DW_YEARS = ee.List.sequence(2016, 2025);

// Annual share of observations classified as "built" (class 6).
var dwBuiltFreq = ee.ImageCollection(DW_YEARS.map(function (y) {
  y = ee.Number(y);
  var start = ee.Date.fromYMD(y, 1, 1);
  var col = dw.filterDate(start, start.advance(1, 'year')).select('label');
  return col.map(function (i) { return i.eq(6); })
            .mean()
            .rename('built_freq')
            .set('year', y)
            .set('system:time_start', start.millis());
}));

// --------------------------------------------------------------- MAP ----
Map.centerObject(AOI, 12);
Map.setOptions('SATELLITE');

var epochPalette = ['#2b0b3f', '#4a1a6b', '#6c2a8f', '#8f3b9e', '#b14d93',
                    '#cf6180', '#e57a67', '#f29a4c', '#f9be3a', '#fbe34a'];
Map.addLayer(firstBuilt, {min: 1975, max: 2020, palette: epochPalette},
             'GHSL: first epoch built (1975 dark -> 2020 yellow)');

Map.addLayer(dwBuiltFreq.filter(ee.Filter.eq('year', 2016)).first().clip(AOI),
             {min: 0, max: 1, palette: ['000000', 'ff3b30']},
             'Dynamic World built frequency 2016', false);
Map.addLayer(dwBuiltFreq.filter(ee.Filter.eq('year', 2025)).first().clip(AOI),
             {min: 0, max: 1, palette: ['000000', 'ff3b30']},
             'Dynamic World built frequency 2025', false);

// "New built since 2016": built most of the time in 2025, rarely in 2016.
var dw16 = dwBuiltFreq.filter(ee.Filter.eq('year', 2016)).first();
var dw25 = dwBuiltFreq.filter(ee.Filter.eq('year', 2025)).first();
var newBuilt = dw25.gt(0.5).and(dw16.lt(0.2)).selfMask().clip(AOI);
Map.addLayer(newBuilt, {palette: ['ffcc00']}, 'Dynamic World: new built 2016 -> 2025');

Map.addLayer(ee.Image().paint(AOI, 0, 2), {palette: ['ffffff']}, 'Study area');

// ------------------------------------------------------------ EXPORTS ---
Export.image.toDrive({
  image: firstBuilt,
  description: 'ghsl_first_built_epoch',
  folder: EXPORT_FOLDER,
  region: AOI,
  scale: 100,
  crs: 'EPSG:4326',
  maxPixels: 1e9
});

Export.image.toDrive({
  image: newBuilt.unmask(0).toByte(),
  description: 'dw_new_built_2016_2025',
  folder: EXPORT_FOLDER,
  region: AOI,
  scale: 10,
  crs: 'EPSG:4326',
  maxPixels: 1e10
});

Export.table.toDrive({
  collection: builtArea,
  description: 'ghsl_built_area_by_epoch',
  folder: EXPORT_FOLDER,
  fileFormat: 'CSV'
});
