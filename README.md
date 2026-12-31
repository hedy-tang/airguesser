# AirGuesser

Open [index.html](index.html) to play five rounds with Seattle photographs. The game works offline.

## What the answer means

Each answer is the **daily PM2.5 AQI** reported in [EPA AirData](https://aqs.epa.gov/aqsweb/airdata/download_files.html) for Seattle’s 10th & Weller monitor on the photograph’s local capture date. Air quality can vary across the city and throughout the day. A photo alone cannot tell you the AQI at the camera.

## Photo credits and readings

The links below lead to the original Wikimedia Commons pages, including the capture dates. The game uses 1,280-pixel versions, cropped to fit the screen. All five photos and their resized or cropped versions are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

| Seattle view | Photographer | Local date | Daily PM2.5 (µg/m³) | AQI |
| --- | --- | --- | ---: | ---: |
| [Queen Anne Hill](https://commons.wikimedia.org/wiki/File:Downtown_Seattle_skyline_from_W_Kinnear_Place,_Aug_2022.jpg) | SounderBruce | 2022-08-02 | 6.4 | 36 |
| [Kerry Park](https://commons.wikimedia.org/wiki/File:Seattle_skyline_from_Kerry_Park_under_wildfire_smoke,_August_2023.jpg) | SounderBruce | 2023-08-20 | 46.0 | 127 |
| [Elliott Bay](https://commons.wikimedia.org/wiki/File:Seattle_-_Downtown_skyline_from_Elliott_Bay_2022-07-25.jpg) | Joe Mabel | 2022-07-25 | 10.5 | 54 |
| [Dr. José Rizal Bridge](https://commons.wikimedia.org/wiki/File:Smokey_skyline_view_of_Downtown_Seattle_from_Rizal_Bridge_-_Sept_11,_2020.jpg) | SounderBruce | 2020-09-11 | 131.3 | 207 |
| [SODO Station](https://commons.wikimedia.org/wiki/File:Haze_at_Sodo_Station,_10_September_2022.jpg) | Buidhe | 2022-09-10 | 44.5 | 123 |

To check a reading, open the EPA daily PM2.5 archive for [2020](https://aqs.epa.gov/aqsweb/airdata/daily_88101_2020.zip), [2022](https://aqs.epa.gov/aqsweb/airdata/daily_88101_2022.zip) or [2023](https://aqs.epa.gov/aqsweb/airdata/daily_88101_2023.zip). Filter the CSV to state `53`, county `033`, site `0030`, parameter `88101`, POC `5`, sample duration `24-HR BLK AVG` and the matching `Date Local`. Read the `Arithmetic Mean` and `AQI` columns. Category names follow [AirNow](https://www.airnow.gov/aqi/aqi-basics/).
