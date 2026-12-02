<h1 align="center">🗺️ Riyadh Services Map</h1>
<p align="center"><b>Find the nearest hospital, school, pharmacy or mosque in Riyadh, route to it, and check where service coverage is missing.</b><br>خريطة تفاعلية لخدمات الرياض: أقرب خدمة، أقصر طريق، وتحليل التغطية</p>

<p align="center">
  <a href="https://mawadrezk.github.io/riyadh-map-services/"><img src="https://img.shields.io/badge/Live_Demo-Open_the_map-1976d2?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live demo"></a>
</p>
<p align="center">
  <img src="https://img.shields.io/badge/Leaflet-1.9.4-199900?logo=leaflet&logoColor=white" alt="Leaflet">
  <img src="https://img.shields.io/badge/Turf.js-6.5.0-3bb2d0" alt="Turf.js">
  <img src="https://img.shields.io/badge/OSRM-Routing-2b6cb0" alt="OSRM">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/GitHub_Pages-Deployed-222?logo=github&logoColor=white" alt="GitHub Pages">
</p>

<p align="center"><a href="https://mawadrezk.github.io/riyadh-map-services/"><img src="preview.svg" alt="Riyadh Services Map preview" width="100%"></a></p>

## Overview
A spatial-analysis web map for Riyadh. A user picks a point (or uses GPS), and the map finds the closest services, draws the shortest road route to one of them, and shows which areas fall outside service coverage. The goal is simple: people should not have to guess where the nearest service is or which districts are underserved.

## Features
| | Feature | What it does |
|---|---|---|
| 🎯 | **Nearest 3 services** | Measures distance to every service with Turf.js and lists the 3 closest. |
| 🛣️ | **Shortest route** | Uses OSRM to route on real roads (not a straight line) and shows distance and estimated time. |
| 🟢 | **Coverage analysis** | Draws a 2 km buffer around services. Areas outside the circles are treated as unserved. |
| ⭕ | **Buffer tool** | Buffers any shape you draw by a distance in meters that you choose. |
| 🔎 | **Search and filter** | Filter by type (hospitals, schools, pharmacies, mosques) and search by name. |
| ✏️ | **Drawing tools** | Draw lines, polygons, rectangles and markers with Leaflet.draw. |
| 📍 | **GPS location** | Place your position on the map or use your device GPS. |
| ⬇️ | **Export** | Export your drawings as GeoJSON and a CSV table (with UTM coordinates, length and area). |
| 🛰️ | **Base layers** | Switch between OpenStreetMap and satellite imagery. |
| 📱 | **Responsive** | Works on mobile and desktop. |

## Tech stack
| Area | Tools |
|---|---|
| Languages | JavaScript, HTML5, CSS3 |
| Map | [Leaflet](https://leafletjs.com/) 1.9.4, Leaflet.markercluster 1.5.3 |
| Drawing | Leaflet.draw 1.0.4 |
| Spatial analysis | [Turf.js](https://turfjs.org/) 6.5.0 (distance, buffer) |
| Routing | Leaflet Routing Machine 3.2.12 with the public OSRM server |
| Data | GeoJSON files (hospitals, mosques, pharmacies, schools), OpenStreetMap points |
| Hosting | GitHub Pages |

## Run locally
```bash
git clone https://github.com/mawadrezk/riyadh-map-services.git
cd riyadh-map-services
# serve the folder (needed so the browser can load the GeoJSON files)
python -m http.server 8000
# open http://localhost:8000
```

## Project structure
```
├── index.html          # page and control panel
├── app.js              # map, analysis, routing, export logic
├── style.css           # styles
├── hospitals.geojson
├── mosques.geojson
├── pharmacy.geojson
└── school.geojson
```

## Notes
- Routing depends on the public OSRM demo server, so it needs an internet connection.
- Map tiles: © OpenStreetMap contributors.

## Author
**Mohamed Kandil**, Survey and GIS Manager, Riyadh. Learning React and the ArcGIS Maps SDK.
[GitHub](https://github.com/mawadrezk) · [LinkedIn](https://www.linkedin.com/in/mohamed-awad-kandiel)
