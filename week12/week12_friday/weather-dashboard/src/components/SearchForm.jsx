import { useState } from 'react'

// Input: a city name OR latitude + longitude. Calls onSearch with the typed values; the parent does the fetching.
export default function SearchForm({ onCitySearch, onCoordinateSearch, onUseMyLocation, busy }) {
  const [mode, setMode] = useState('city')
  const [city, setCity] = useState('')
  const [latitude, setLatitude] = useState('')
  const [longitude, setLongitude] = useState('')

  function submit(event) {
    event.preventDefault()
    if (mode === 'city') onCitySearch(city)
    else onCoordinateSearch(latitude, longitude)
  }

  return (
    <form className="search" onSubmit={submit}>
      <div className="modes" role="group" aria-label="Search by">
        <button type="button" className="pill" aria-pressed={mode === 'city'} onClick={() => setMode('city')}>
          City name
        </button>
        <button type="button" className="pill" aria-pressed={mode === 'coords'} onClick={() => setMode('coords')}>
          Latitude / longitude
        </button>
      </div>

      {mode === 'city' ? (
        <div className="row">
          <label className="sr-only" htmlFor="city">
            City name
          </label>
          <input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Seoul" />
        </div>
      ) : (
        <div className="row">
          <label className="sr-only" htmlFor="lat">
            Latitude
          </label>
          <input id="lat" value={latitude} onChange={(e) => setLatitude(e.target.value)} placeholder="Latitude (37.57)" inputMode="decimal" />
          <label className="sr-only" htmlFor="lon">
            Longitude
          </label>
          <input id="lon" value={longitude} onChange={(e) => setLongitude(e.target.value)} placeholder="Longitude (126.98)" inputMode="decimal" />
        </div>
      )}

      <div className="row">
        <button type="submit" className="button" disabled={busy}>
          Get weather
        </button>
        <button type="button" className="button ghost" onClick={onUseMyLocation} disabled={busy}>
          Use my location
        </button>
      </div>
    </form>
  )
}
