<p align="center">
  <img src="assets/banner.svg" alt="Breeze Weather — Modular ES6 Dashboard" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-ES6_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge" alt="MIT License">
  </a>
</p>

---

## Features

- City weather search with debounced geolocation support
- Dynamic weather themes and HTML5 Canvas particle animations (`clear`, `clouds`, `rain`, `drizzle`, `thunderstorm`, `snow`, `mist`)
- Instant `°C` / `°F` unit toggle
- Browser-local API key and last-searched city persistence (`localStorage`)
- Skeleton loading states and user-friendly error handling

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

## Project Structure

```
.
├── assets/
│   └── banner.svg            # Repository header graphic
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
