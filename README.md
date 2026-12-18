# Breeze — Weather App

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A responsive weather dashboard built with **HTML5**, **CSS3**, and **Vanilla ES6 Modules**, powered by the [OpenWeatherMap API](https://openweathermap.org/api) with dynamic particle canvas animations.

---

## Features

- City weather search with debounced geolocation support
- Dynamic weather themes and HTML5 Canvas particle animations (`clear`, `clouds`, `rain`, `drizzle`, `thunderstorm`, `snow`, `mist`)
- Instant `°C` / `°F` unit toggle
- Browser-local API key and last-searched city persistence (`localStorage`)
- Skeleton loading states and user-friendly error handling

---

## Project Structure

```
.
├── css/
│   ├── animations.css
│   ├── index.css
│   ├── layout.css
│   └── weather.css
├── js/
│   ├── animations.js
│   ├── api.js
│   ├── app.js
│   └── ui.js
├── tests/
│   └── app.test.mjs          # Node built-in test suite
├── index.html
└── LICENSE
```

---

## Getting Started

Because the app uses ES modules (`<script type="module">`), serve it over HTTP rather than opening `index.html` via `file://`:

```bash
git clone https://github.com/16jayendrasingh-star/Waetherapp2.git
cd Waetherapp2
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser and enter your free [OpenWeatherMap API key](https://openweathermap.org/api) in the welcome modal. Your key is stored only in your browser's `localStorage`.

---

## Preview

<img width="1500" height="709" alt="Weather dashboard clear theme" src="https://github.com/user-attachments/assets/1be0d02c-3aee-4f20-bb9a-4839413a1a21" />
<img width="1517" height="723" alt="Weather dashboard weather view" src="https://github.com/user-attachments/assets/0510ef11-da36-4543-aa53-fe5a9f4e35d7" />

---

## Testing

```bash
node --test tests/app.test.mjs
```

## Roadmap

- 5-Day / 3-hour weather forecast view
- Saved favorite cities list
- Offline caching via Service Worker

## License

Licensed under the [MIT License](LICENSE).
