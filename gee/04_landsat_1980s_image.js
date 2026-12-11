/**** 04_landsat_1980s_image.js ***********************************************
 * Meknes VSB investigation: one Landsat 5 image of the city in the late 1980s,
 * for the "1980s-1990s" slide of the website timeline.
 *
 * Landsat 5 (30 m) is the earliest usable satellite record here. This builds a
 * cloud-free dry-season median from 1985-1989 and prints a link that downloads
 * it as a PNG covering exactly the AOI rectangle below.
 *
 * HOW TO USE
 *   1. Paste into the Earth Engine Code Editor and press Run.
 *   2. Check the layer on the map, and check the scene count in the Console.
 *   3. Open the Tasks tab (top right) and click RUN on the export. It lands in
 *      Google Drive > meknes_vsb_gee as a GeoTIFF.
 *   4. Download it, open it in Preview, and File > Export as PNG. Save it as
 *      site/img/historic/meknes_landsat_1985.png (or send me the GeoTIFF).
 *
 * The AOI corners (west, south, east, north) are the image's corners on the
 * map, so keep them as they are unless you also update the registration.
 ****************************************************************************/

// ---------------------------------------------------------------- CONFIG --
var WEST = -5.62, SOUTH = 33.83, EAST = -5.45, NORTH = 33.95;
var AOI = ee.Geometry.Rectangle([WEST, SOUTH, EAST, NORTH]);
var START_YEAR = 1985;
var END_YEAR = 1989;
var SEASON_START_MONTH = 5;   // May
var SEASON_END_MONTH = 9;     // September (dry season: fewer clouds)
var OUT_PIXELS = 1700;        // width of the PNG; the source is 30 m, so this is upsampled

// ------------------------------------------------------------ LANDSAT 5 --
function maskAndScale(img) {
  var qa = img.select('QA_PIXEL');
  var clear = qa.bitwiseAnd(1 << 1).eq(0)        // dilated cloud
      .and(qa.bitwiseAnd(1 << 3).eq(0))          // cloud
      .and(qa.bitwiseAnd(1 << 4).eq(0))          // cloud shadow
      .and(qa.bitwiseAnd(1 << 5).eq(0));         // snow
  var sr = img.select(['SR_B3', 'SR_B2', 'SR_B1'], ['red', 'green', 'blue'])
      .multiply(0.0000275).add(-0.2);
  return sr.updateMask(clear);
}

var col = ee.ImageCollection('LANDSAT/LT05/C02/T1_L2')
  .filterBounds(AOI)
  .filter(ee.Filter.calendarRange(START_YEAR, END_YEAR, 'year'))
  .filter(ee.Filter.calendarRange(SEASON_START_MONTH, SEASON_END_MONTH, 'month'));

print('Landsat 5 scenes used', col.size());

var composite = col.map(maskAndScale).median().clip(AOI);

// Smooth upsampling so the 30 m pixels do not show as blocks.
var vis = composite.resample('bicubic').visualize({
  bands: ['red', 'green', 'blue'], min: 0.02, max: 0.28, gamma: 1.25
});

Map.centerObject(AOI, 12);
Map.addLayer(vis, {}, 'Landsat 5, ' + START_YEAR + '-' + END_YEAR);

// Export to Google Drive (a file you can download). Run it from the Tasks tab.
// 1700 x 1200 pixels across the AOI exactly, so the image corners are the AOI corners.
Export.image.toDrive({
  image: vis,
  description: 'meknes_landsat_1985_1989',
  folder: 'meknes_vsb_gee',
  region: AOI,
  dimensions: '1700x1200',
  crs: 'EPSG:4326',
  fileFormat: 'GeoTIFF',
  maxPixels: 1e9
});
print('Now open the Tasks tab (top right), click RUN on meknes_landsat_1985_1989, then download it from Drive > meknes_vsb_gee.');
print('Corners for the site (top-left, top-right, bottom-right, bottom-left):',
      [[WEST, NORTH], [EAST, NORTH], [EAST, SOUTH], [WEST, SOUTH]]);
