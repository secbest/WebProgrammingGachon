# Weather Dashboard

Week 12 (Friday) React Effects homework (K0126002 Web Programming).

- Open-Meteo API: free, no API key (`src/weather.js`)
- Input: city name (geocoding endpoint) or latitude + longitude (`src/components/SearchForm.jsx`)
- Display: current temperature, wind speed and weather description (`src/components/WeatherCard.jsx`)
- `useEffect` fetch: runs when the coordinates change, shows a loading state, cancels stale requests with `AbortController`, and handles errors: network down, bad coordinates, city not found and rate limit (`src/App.jsx`)
- Bonus: "Use my location" button with `navigator.geolocation`

Live demo: `demo/` (built output).

## Run it

```
npm install
npm run dev
```

Rebuild the demo with `npx vite build --outDir demo --emptyOutDir`.
