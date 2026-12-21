# ATMOS — Weather, in its element

ATMOS is a responsive, editorial-style weather experience built with **HTML, CSS and vanilla JavaScript**. Its visual direction takes inspiration from sunset mountain landscapes, warm atmospheric colour, restrained typography and a clean information hierarchy.

> A weather interface should feel as considered as the sky it describes.

## Preview

The main experience opens with a cinematic mountain scene and a live conditions panel. Below it, the page presents atmospheric metrics, an hourly temperature trend, a seven-day outlook and an interactive scene preview.

## Features

- Search for cities worldwide using Open-Meteo Geocoding.
- Live conditions: temperature, apparent temperature, humidity, wind, precipitation and weather code.
- Seven-day daily outlook with highs, lows and precipitation probability.
- Near-term hourly forecast and a lightweight SVG temperature trend.
- Additional atmospheric metrics: UV index, sunrise/sunset, visibility, sea-level pressure and cloud cover.
- Celsius/Fahrenheit display toggle.
- Browser geolocation (with permission) for local weather.
- Quick city shortcuts for Pune, Mumbai, Delhi and London.
- Atmosphere Studio to preview clear, cloudy, foggy, rainy, snowy and storm scenes in day/night lighting. Preview mode changes the visual scene only; live readings remain clearly separate.
- Responsive layout for desktop, tablet and mobile, plus reduced-motion support.

## Built with

- Semantic HTML5
- CSS Grid, Flexbox, custom properties and responsive media queries
- Vanilla JavaScript (ES6+), Fetch API and DOM manipulation
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs)

No API key is required for the public Open-Meteo endpoints used in this project. Review the provider's current terms and fair-use guidance before using this project commercially or at high traffic.

## Run locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Start `index.html` with the Live Server extension, or serve the folder using any local static web server.
4. Search for a city such as Pune, Mumbai, Delhi or London.

Geolocation generally requires `localhost` or a secure HTTPS context and the user's permission.

## Project structure

```text
3D-Weather-Dashboard/
├── assets/
│   ├── atmos-hero.svg
│   ├── atmos-storm-desert.png
│   └── atmos-sunset-mountains.png
├── index.html
├── style.css
├── script.js
├── README.md
├── README.txt
├── LICENSE
└── .gitignore
```

## How it works

1. The user enters a place name.
2. The Geocoding API returns coordinates and location metadata.
3. The Forecast API receives those coordinates and requests current, hourly and daily variables.
4. JavaScript maps WMO weather codes to descriptions and visual states.
5. The interface updates the current conditions, metric cards, hourly trend and seven-day forecast from the returned JSON.
6. The unit control converts displayed temperatures without making another API request.

## Data and accuracy notes

- Forecast values are provider data and can change as forecasts update.
- The Atmosphere Studio is a visual preview. It does not alter or fabricate the live weather readings.
- Some metrics may be unavailable for particular responses; the interface displays an unavailable state rather than inventing a value.
- This is an educational portfolio project, not an emergency-warning service.

## Accessibility and responsive design

The interface uses semantic sections, labelled controls, live status messaging, visible keyboard focus, fluid typography and a reduced-motion preference. Layout breakpoints adapt the feature panel, data grid and forecast cards to narrow screens.

## Deployment on GitHub Pages

1. Create a GitHub repository and upload the **contents** of this project folder.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait for the Pages deployment to finish and open the published URL.

Keep `index.html`, `style.css`, `script.js` and the `assets` directory together at the repository root so relative paths resolve correctly.

## Future improvements

- Search suggestions and recent locations
- Wind direction and gust visualisation
- Installable PWA with offline fallback
- Automated UI tests and performance checks
- Internationalisation and more accessible iconography

## License

Released under the MIT License. See [LICENSE](LICENSE).
---
