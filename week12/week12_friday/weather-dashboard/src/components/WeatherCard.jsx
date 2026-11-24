// The target widget: place, temperature, description and wind speed, plus loading and error states.
export default function WeatherCard({ placeName, weather, loading, error }) {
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
          <p className="place">{placeName}</p>
          <p className="temp">{weather.temperature} °C</p>
          <p className="desc">{weather.description}</p>
          <p className="muted">wind {weather.windSpeed} km/h</p>
        </>
      )}
    </section>
  )
}
