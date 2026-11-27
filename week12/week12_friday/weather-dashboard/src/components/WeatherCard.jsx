// The target widget: place, temperature, description and wind speed, plus loading and error states.
export default function WeatherCard({ place, weather, loading, error }) {
  return (
    <section className="widget" aria-label="Current weather" aria-live="polite">
      {loading && <p className="muted">Loading weather…</p>}

      {!loading && error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && weather && (
        <>
          <p className="place">{place.name}</p>
          <p className="coords muted">
            Latitude {place.latitude.toFixed(4)}° · Longitude {place.longitude.toFixed(4)}°
          </p>
          <p className="temp">{weather.temperature} °C</p>
          <p className="desc">{weather.description}</p>
          <p className="muted">wind {weather.windSpeed} km/h</p>
        </>
      )}
    </section>
  )
}
