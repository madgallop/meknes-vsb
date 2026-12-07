/**** 03_site_timeseries.js *************************************************
 * Meknes VSB investigation: what happened at each site, year by year?
 *
 * For every polygon in your sites layer (bidonvilles, resettlement sites,
 * Nzala Raddaya, ...) this computes annual time series from three sources:
 *
 *   A. Landsat 5/7/8/9 (30 m, 1985-2025): NDVI, NDBI, visible brightness.
 *      Clearances usually show as a sharp change in brightness/NDBI.
 *   B. Sentinel-2 (10 m, 2017-2025): same indices at finer resolution.
 *   C. Dynamic World (10 m, 2016-2025): share of observations labeled built.
 *   (Google Open Buildings Temporal does not cover Morocco, so building
 *    counts come from hand-digitized points; see README.)
 *
 * All results export as one long CSV (site x year x source) for charts.
 *
 * IMPORTANT: the satellite indices are evidence of change, not proof of
 * cause. Pair every claim with a dated source or Google Earth image pair.
 * Use ONE fixed analysis polygon per site (its maximum footprint), so the
 * area stays constant and changes reflect what happened inside it.
 ****************************************************************************/

// ---------------------------------------------------------------- CONFIG --
// Upload your digitized sites (see README) and paste the asset path here.
// Required field: name. Recommended: role, program, operator, loc_conf.
var SITES_ASSET = 'projects/YOUR-CLOUD-PROJECT/assets/meknes_vsb_sites';
var sites = ee.FeatureCollection(SITES_ASSET);

var AOI = ee.Geometry.Rectangle([-5.70, 33.82, -5.40, 34.00]);
var SEASON_START_MONTH = 5;
var SEASON_END_MONTH = 9;
var EXPORT_FOLDER = 'meknes_vsb_gee';

var BANDS = ['blue', 'green', 'red', 'nir', 'swir1', 'swir2'];

function addIndices(img) {
  var ndvi = img.normalizedDifference(['nir', 'red']).rename('ndvi');
  var ndbi = img.normalizedDifference(['swir1', 'nir']).rename('ndbi');
  var bright = img.select(['blue', 'green', 'red']).reduce(ee.Reducer.mean())
                  .rename('bright');
  return img.addBands([ndvi, ndbi, bright]);
}

// One row per site for a given annual image.
function siteStats(img, year, source, scale) {
  return img.reduceRegions({
    collection: sites,
    reducer: ee.Reducer.mean(),
    scale: scale
  }).map(function (f) {
    return f.set({year: year, source: source}).setGeometry(null);
  });
}

// ---------------------------------------------------------- A. LANDSAT ---
function maskAndScale(img, srBands) {
  var qa = img.select('QA_PIXEL');
  var clear = qa.bitwiseAnd(1 << 1).eq(0)
      .and(qa.bitwiseAnd(1 << 3).eq(0))
      .and(qa.bitwiseAnd(1 << 4).eq(0))
      .and(qa.bitwiseAnd(1 << 5).eq(0));
  var sr = img.select(srBands, BANDS).multiply(0.0000275).add(-0.2);
  return ee.Image(sr.updateMask(clear).updateMask(img.select('QA_RADSAT').eq(0))
                    .copyProperties(img, ['system:time_start']));
}
function prepLandsat(id, srBands) {
  return ee.ImageCollection(id).filterBounds(AOI)
    .filter(ee.Filter.calendarRange(SEASON_START_MONTH, SEASON_END_MONTH, 'month'))
    .map(function (img) { return maskAndScale(img, srBands); });
}
var L57 = ['SR_B1', 'SR_B2', 'SR_B3', 'SR_B4', 'SR_B5', 'SR_B7'];
var L89 = ['SR_B2', 'SR_B3', 'SR_B4', 'SR_B5', 'SR_B6', 'SR_B7'];
var landsat = prepLandsat('LANDSAT/LT05/C02/T1_L2', L57)
  .merge(prepLandsat('LANDSAT/LE07/C02/T1_L2', L57))
  .merge(prepLandsat('LANDSAT/LC08/C02/T1_L2', L89))
  .merge(prepLandsat('LANDSAT/LC09/C02/T1_L2', L89));

var landsatRows = ee.FeatureCollection(ee.List.sequence(1985, 2025).map(function (y) {
  y = ee.Number(y);
  var start = ee.Date.fromYMD(y, 1, 1);
  var col = landsat.filterDate(start, start.advance(1, 'year'));
  var rows = siteStats(addIndices(col.median()).select(['ndvi', 'ndbi', 'bright']),
                       y, 'landsat', 30);
  // Skip years with no usable scenes.
  return ee.FeatureCollection(ee.Algorithms.If(col.size().gt(0), rows,
                                               ee.FeatureCollection([])));
})).flatten();

// ------------------------------------------------------- B. SENTINEL-2 ---
var csPlus = ee.ImageCollection('GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED');
var s2 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(AOI)
  .filter(ee.Filter.calendarRange(SEASON_START_MONTH, SEASON_END_MONTH, 'month'))
  .linkCollection(csPlus, ['cs'])
  .map(function (img) {
    return img.updateMask(img.select('cs').gte(0.6))
              .select(['B2', 'B3', 'B4', 'B8', 'B11', 'B12'], BANDS)
              .divide(10000)
              .copyProperties(img, ['system:time_start']);
  });

var s2Rows = ee.FeatureCollection(ee.List.sequence(2017, 2025).map(function (y) {
  y = ee.Number(y);
  var start = ee.Date.fromYMD(y, 1, 1);
  var img = ee.ImageCollection(s2.filterDate(start, start.advance(1, 'year'))).median();
  return siteStats(addIndices(img).select(['ndvi', 'ndbi', 'bright']), y, 'sentinel2', 10);
})).flatten();

// ---------------------------------------------------- C. DYNAMIC WORLD ---
var dw = ee.ImageCollection('GOOGLE/DYNAMICWORLD/V1').filterBounds(AOI);
var dwRows = ee.FeatureCollection(ee.List.sequence(2016, 2025).map(function (y) {
  y = ee.Number(y);
  var start = ee.Date.fromYMD(y, 1, 1);
  var freq = dw.filterDate(start, start.advance(1, 'year')).select('label')
               .map(function (i) { return i.eq(6); }).mean().rename('dw_built_freq');
  return siteStats(freq, y, 'dynamic_world', 10);
})).flatten();

// -------------------------------------------------------------- CHARTS ---
print('Sites loaded', sites.aggregate_array('name'));

print(ui.Chart.feature.groups({
  features: landsatRows, xProperty: 'year', yProperty: 'bright', seriesProperty: 'name'
}).setOptions({title: 'Landsat visible brightness by site (clearances = jumps)',
               hAxis: {format: '####'}, lineWidth: 1, pointSize: 2}));

print(ui.Chart.feature.groups({
  features: landsatRows, xProperty: 'year', yProperty: 'ndbi', seriesProperty: 'name'
}).setOptions({title: 'Landsat NDBI by site', hAxis: {format: '####'},
               lineWidth: 1, pointSize: 2}));

print(ui.Chart.feature.groups({
  features: dwRows, xProperty: 'year', yProperty: 'dw_built_freq', seriesProperty: 'name'
}).setOptions({title: 'Dynamic World: share of observations labeled built',
               hAxis: {format: '####'}, vAxis: {viewWindow: {min: 0, max: 1}}}));

// ----------------------------------------------------------------- MAP ---
Map.centerObject(sites, 13);
Map.setOptions('SATELLITE');
Map.addLayer(ee.Image().paint(sites, 0, 2), {palette: ['3b82f6']}, 'Sites');

// ------------------------------------------------------------- EXPORT ---
var allRows = landsatRows.merge(s2Rows).merge(dwRows);
Export.table.toDrive({
  collection: allRows,
  description: 'meknes_site_timeseries',
  folder: EXPORT_FOLDER,
  fileFormat: 'CSV'
});
