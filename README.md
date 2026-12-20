<p align="center">
  <img src="assets/banner.svg" alt="Breeze Weather — Modular ES6 Dashboard" width="100%">
</p>

<p align="center">
  <a href="https://16jayendrasingh-star.github.io/breeze-weather-app/">
    <img src="https://img.shields.io/badge/Live_Demo-GitHub_Pages-0EA5E9?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Demo on GitHub Pages">
  </a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-ES6_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <a href="https://github.com/16jayendrasingh-star/breeze-weather-app/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/16jayendrasingh-star/breeze-weather-app/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI" alt="CI Status">
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge" alt="MIT License">
  </a>
</p>

<p align="center">
  <strong>Zero build step. Zero runtime dependencies. Real-time weather with ~60fps canvas particle effects.</strong>
</p>

```bash
python3 -m http.server 8000
```

---

## What It Does

- **Instant city search** with Enter-key submit, skeleton loading cards, and friendly HTTP error toasts (`401`, `404`, `429`, offline).
- **One-click geolocation** (debounced, with timeout/permission-denied fallback prompts).
- **Live weather canvas** matching OpenWeatherMap condition IDs (`clear`, `clouds`, `rain`, `drizzle`, `thunderstorm`, `snow`, `mist`) and day/night themes.
- **Instant `°C` / `°F` toggle** without refetching API data.
- **Client-only key storage:** Paste your OpenWeatherMap API key once in the welcome modal—it persists locally in `localStorage` (`breeze_api_key`) along with your last city (`breeze_last_city`).

---

## Preview

<table>
  <tr>
    <td width="50%">
      <img src="https://github.com/user-attachments/assets/1be0d02c-3aee-4f20-bb9a-4839413a1a21" alt="Weather dashboard clear theme" width="100%">
    </td>
    <td width="50%">
      <img src="https://github.com/user-attachments/assets/0510ef11-da36-4543-aa53-fe5a9f4e35d7" alt="Weather dashboard weather view" width="100%">
    </td>
  </tr>
</table>

---

## Architecture

| File | Responsibility |
| :--- | :--- |
| `index.html` | Semantic shell, API-key modal, skeleton placeholders, weather detail cards |
| `js/app.js` | Entry point: event wiring, debounce utility, fetch → render pipeline, geolocation |
| `js/api.js` | OpenWeatherMap HTTP client, error mapping, `localStorage` helpers, OWM code mapper |
| `js/ui.js` | DOM rendering, day/night themes, SVG weather icons, `°C`/`°F` unit toggle |
| `js/animations.js` | Full-viewport `requestAnimationFrame` particle engine per weather type |
| `css/*.css` | Theme tokens (`index.css`), layout (`layout.css`), cards (`weather.css`), effects (`animations.css`) |
| `tests/app.test.mjs` | Built-in `node:test` checks for asset paths, condition mapping, and input validation |

---

## Getting Started

Because the app uses native ES modules (`<script type="module">`), serve it over HTTP rather than opening `index.html` directly via `file://`:

```bash
git clone https://github.com/16jayendrasingh-star/breeze-weather-app.git
cd breeze-weather-app
python3 -m http.server 8000
```

Open `http://localhost:8000` and enter your free [OpenWeatherMap API key](https://openweathermap.org/api).

## Testing

```bash
for f in js/*.js; do node --check "$f"; done
node --test tests/app.test.mjs
```

## Roadmap

- 5-Day / 3-hour forecast strip
- Saved favorite cities list
- Offline caching via Service Worker

## License

Licensed under the [MIT License](LICENSE).
