// Lesson 4, Part 2 | Writing Spectral Index Formulas in Google Earth Engine
// Khalil Gholamnia | Run this script in the Earth Engine JavaScript Code Editor.

// 1. Use the same study area and 2025 date range as in Part 1.
var roi = ee.Geometry.Rectangle([51.80, 35.50, 52.80, 36.50]);
Map.centerObject(roi, 9);
var scenes = ee.ImageCollection('LANDSAT/LC08/C02/T1_TOA')
    .filterBounds(roi)
    .filterDate('2025-04-01', '2025-08-01')
    .filter(ee.Filter.lt('CLOUD_COVER', 5))
    .sort('CLOUD_COVER', false);
print('Number of Landsat 8 scenes', scenes.size());

// For each pixel, the mosaic uses the last available unmasked value.
var image = scenes.mosaic().clip(roi);
var nir = image.select('B5');
var red = image.select('B4');
var pair = image.select(['B5', 'B4']);
print('Band order for index-based methods', pair.bandNames());
Map.addLayer(image, {bands: ['B4','B3','B2'], min: 0.04, max: 0.32}, 'Landsat 8 RGB', false);

// 2. Seven ways to calculate NDVI
// Method 1: Use normalizedDifference with band names.
var n1 = image.normalizedDifference(['B5', 'B4']);

// Method 2: Apply arithmetic operations to single-band images.
var n2 = nir.subtract(red).divide(nir.add(red));

// Method 3: Define named variables in an expression.
var n3 = image.expression('(NIR - RED) / (NIR + RED)', {
  NIR: nir, RED: red
});

// Method 4: Reference bands directly by name using b().
var n4 = image.expression(
    '(b("B5") - b("B4")) / (b("B5") + b("B4"))');

// Method 5: Use zero-based band positions in the two-band image.
var n5 = pair.expression('(b(0) - b(1)) / (b(0) + b(1))');

// Method 6: Pass the entire image and access bands using dot notation.
var n6 = ee.Image().expression(
    '(L.B5 - L.B4) / (L.B5 + L.B4)', {L: image});

// Method 7: Pass the two-band image and access bands using bracket notation.
var n7 = ee.Image().expression(
    '(L[0] - L[1]) / (L[0] + L[1])', {L: pair});

// 3. Compare all seven methods on the same valid pixels.
var valid = nir.gte(0).and(red.gte(0)).and(nir.add(red).gt(0));
var results = ee.Image.cat([n1,n2,n3,n4,n5,n6,n7])
    .rename(['ND_function','Arithmetic','Variables','Band_names',
             'Band_positions','Dot_names','Bracket_positions'])
    .updateMask(valid);
var vis = {min: -0.15, max: 0.75, palette: ['21548c','f4e3b2','a4cf65','126532']};
Map.addLayer(results, {bands: ['ND_function'], min: vis.min, max: vis.max,
    palette: vis.palette}, 'NDVI - 7 methods', true);
print('NDVI values from all seven methods at three sample pixels', results.sample({
  region: roi, scale: 30, numPixels: 100, seed: 4, geometries: true
}).limit(3));

// For each pixel, subtract the lowest NDVI value from the highest across all seven methods.
var spread = results.reduce(ee.Reducer.max())
    .subtract(results.reduce(ee.Reducer.min())).rename('spread');
print('Maximum NDVI difference within 3 km of the study area center', spread.reduceRegion({
  reducer: ee.Reducer.max(), geometry: roi.centroid(1).buffer(3000),
  scale: 30, maxPixels: 1e6
}));

// 4. Practice with two additional spectral indices: NDMI and SAVI.
var ndmi = image.normalizedDifference(['B5','B6']).rename('NDMI');
Map.addLayer(ndmi, vis, 'NDMI', false);

// This SAVI example uses top-of-atmosphere reflectance and a soil adjustment factor of 0.5.
var savi = image.expression('((N - R) / (N + R + L)) * (1 + L)', {
  N: nir, R: red, L: 0.5
}).updateMask(nir.add(red).add(0.5).neq(0)).rename('SAVI');
Map.addLayer(savi, vis, 'SAVI - TOA', false);

// 5. Apply the same NDVI formula to each scene before mosaicking.
function addNDVI(img) {
  var index = img.normalizedDifference(['B5','B4']).rename('NDVI');
  return img.addBands(index);
}
var withNDVI = scenes.map(addNDVI);
print('First image with the new NDVI band', withNDVI.first());

// References
// https://developers.google.com/earth-engine/apidocs/ee-image-expression
// https://developers.google.com/earth-engine/apidocs/ee-image-normalizeddifference
