# Google Earth Engine Tutorials in Persian

[فارسی](./README.md) | English

Hi, I’m **Khalil Gholamnia**. This repository contains the JavaScript code that accompanies my Google Earth Engine video tutorials for the Persian-speaking GIS and remote sensing community.

I’m building a free, comprehensive course in Persian. We start with JavaScript fundamentals and gradually move on to spatial analysis, satellite image processing, and environmental modeling. I add code to this repository as I publish new lessons.

## Where should I start?

If you’re new to Earth Engine, start with **Digital Elevation Models**. For hydrological analysis, work through the TWI lesson first, then move on to SPI. If you’re interested in vegetation mapping, you can go straight to the Landsat 8 lesson.

## Lesson scripts

The lesson numbers match the video series. Select a lesson title to open its code.

| Lesson | Script | What you’ll learn |
|---|---|---|
| 3, Part 1 | [Digital Elevation Models (DEMs)](./03-DEMS) | Compare five elevation models and use SRTM to map slope in degrees and percent, aspect, and hillshade. |
| 3, Part 2 | [Topographic Wetness Index (TWI)](./03.2_TWI) | Use slope and specific catchment area to identify places where moisture is more likely to accumulate. |
| 3, Part 3 | [Stream Power Index (SPI)](./03.3_SPI) | Assess the relative erosion potential of surface runoff and compare raw and log-transformed SPI maps. |
| 4 | [Landsat 8 and the Normalized Difference Vegetation Index (NDVI)](./04_NDVI_Landsat_8) | Filter imagery by location, date, and cloud cover, then map vegetation using `normalizedDifference()`. |

## How to run the scripts

You’ll need a Google account and an active Google Cloud project with Earth Engine access. The scripts run in your browser.

1. Open a lesson from the table above and copy the code.
2. Open the [Google Earth Engine Code Editor](https://code.earthengine.google.com/) and paste the code into a new script.
3. Keep the example settings for your first run and click **Run**.
4. Toggle map layers in **Layers**. To inspect pixel values, select **Inspector** and click a point on the map. The **Console** displays the output of `print()` statements.
5. If the script includes exports, open **Tasks** and click **Run** for each export you want. Once processing finishes, download the files from Google Drive.

## Try it in your own study area

Run the Landsat 8 example and explore the map. Then find the line that defines `roi` and replace the coordinates with the bounds of your study area. Enter the coordinates in this order — **western longitude, southern latitude, eastern longitude, northern latitude**.

```javascript
var roi = ee.Geometry.Rectangle([51.80, 35.50, 52.80, 36.50]);
```

Run the script again. Find a cultivated field and a nearby patch of land with sparse vegetation. Use **Inspector** to read the NDVI value at each location. Which one has the higher value?

When comparing two years, use the same months in both years to reduce the influence of seasonal changes.

## Learning resources

- [Get started with Earth Engine](https://developers.google.com/earth-engine/guides/getstarted) — Set up your account and project.
- [Earth Engine Data Catalog](https://developers.google.com/earth-engine/datasets) — Find imagery, band names, and spatial resolutions.
- [Code Editor guide](https://developers.google.com/earth-engine/guides/playground) — Explore the map tools and learn how to run scripts.

## Questions and suggestions

If you run into a problem, [open an issue](https://github.com/khalilgh33/Google-earth-engine/issues). Include the lesson title, the full error message, and the line number. If you changed the study area or dates, include those details so we can reproduce the problem.

I’d love to hear what you discover when you try these exercises in your own study area. Suggestions for future lessons are welcome, too.
