/**** 02_landsat_composites.js **********************************************
 * Meknes VSB investigation: annual Landsat imagery, 1985-2025
 *
 * Builds one cloud-free dry-season composite per year from Landsat 5/7/8/9
 * (Collection 2, surface reflectance) and exports:
 *   - a timelapse video of the whole study area (for the website), and
 *   - GeoTIFFs for key years (for QGIS figures and before/after sliders).
 *
 * Resolution is 30 m. Good for showing the city spreading outward and
 * large cleared/rebuilt blocks; too coarse to see individual shacks.
 *
 * Known artifact: 2012 has almost only Landsat 7 (SLC-off stripes).
 ****************************************************************************/

// ---------------------------------------------------------------- CONFIG --
var AOI = ee.Geometry.Rectangle([-5.70, 33.82, -5.40, 34.00]);
var START_YEAR = 1985;
var END_YEAR = 2025;
var SEASON_START_MONTH = 5;   // May
var SEASON_END_MONTH = 9;     // September (dry season: fewer clouds)
var KEY_YEARS = [1985, 1995, 2004, 2007, 2010, 2016, 2025];
var EXPORT_FOLDER = 'meknes_vsb_gee';

var BANDS = ['blue', 'green', 'red', 'nir', 'swir1', 'swir2'];

// ------------------------------------------------------------ LANDSAT ---
function maskAndScale(img, srBands) {
  var qa = img.select('QA_PIXEL');
  var clear = qa.bitwiseAnd(1 << 1).eq(0)        // dilated cloud
      .and(qa.bitwiseAnd(1 << 3).eq(0))          // cloud
      .and(qa.bitwiseAnd(1 << 4).eq(0))          // cloud shadow
      .and(qa.bitwiseAnd(1 << 5).eq(0));         // snow
  var unsaturated = img.select('QA_RADSAT').eq(0);
  var sr = img.select(srBands, BANDS).multiply(0.0000275).add(-0.2);
  return ee.Image(sr.updateMask(clear).updateMask(unsaturated)
                    .copyProperties(img, ['system:time_start']));
}

var L57_BANDS = ['SR_B1', 'SR_B2', 'SR_B3', 'SR_B4', 'SR_B5', 'SR_B7'];
var L89_BANDS = ['SR_B2', 'SR_B3', 'SR_B4', 'SR_B5', 'SR_B6', 'SR_B7'];

function prep(id, srBands) {
  return ee.ImageCollection(id)
    .filterBounds(AOI)
    .filter(ee.Filter.calendarRange(SEASON_START_MONTH, SEASON_END_MONTH, 'month'))
    .map(function (img) { return maskAndScale(img, srBands); });
}

var landsat = prep('LANDSAT/LT05/C02/T1_L2', L57_BANDS)
  .merge(prep('LANDSAT/LE07/C02/T1_L2', L57_BANDS))
  .merge(prep('LANDSAT/LC08/C02/T1_L2', L89_BANDS))
  .merge(prep('LANDSAT/LC09/C02/T1_L2', L89_BANDS));

var EMPTY = ee.Image.constant([0, 0, 0, 0, 0, 0]).rename(BANDS).updateMask(0);

function composite(year) {
  year = ee.Number(year);
  var start = ee.Date.fromYMD(year, 1, 1);
  var col = landsat.filterDate(start, start.advance(1, 'year'));
  var img = ee.Image(ee.Algorithms.If(col.size().gt(0), col.median(), EMPTY));
  return img.set({
    year: year,
    n_scenes: col.size(),
    'system:time_start': start.millis()
  });
}

var years = ee.List.sequence(START_YEAR, END_YEAR);
var annual = ee.ImageCollection(years.map(composite));

// Number of scenes per year: check for weak years before trusting a frame.
print('Scenes per year', annual.aggregate_array('year'), annual.aggregate_array('n_scenes'));

// ---------------------------------------------------------------- MAP ---
var rgbVis = {bands: ['red', 'green', 'blue'], min: 0.02, max: 0.30, gamma: 1.2};
Map.centerObject(AOI, 12);
KEY_YEARS.forEach(function (y) {
  Map.addLayer(annual.filter(ee.Filter.eq('year', y)).first().clip(AOI),
               rgbVis, 'Landsat ' + y, y === 2025);
});

// ------------------------------------------------------------ EXPORTS ---
// 1. Timelapse video (add year labels later in the website or video editor).
var frames = annual.map(function (img) {
  return img.visualize(rgbVis).clip(AOI);
});
Export.video.toDrive({
  collection: frames,
  description: 'meknes_landsat_timelapse_' + START_YEAR + '_' + END_YEAR,
  folder: EXPORT_FOLDER,
  region: AOI,
  dimensions: 1080,
  framesPerSecond: 2,
  maxPixels: 1e9
});

// 2. GeoTIFFs for key years (all six bands, reflectance x 10000 as int16).
KEY_YEARS.forEach(function (y) {
  var img = annual.filter(ee.Filter.eq('year', y)).first();
  Export.image.toDrive({
    image: img.multiply(10000).toInt16().clip(AOI),
    description: 'landsat_composite_' + y,
    folder: EXPORT_FOLDER,
    region: AOI,
    scale: 30,
    crs: 'EPSG:4326',
    maxPixels: 1e9
  });
});
