import { useEffect, useState } from 'react'
import SearchForm from './components/SearchForm.jsx'
import WeatherCard from './components/WeatherCard.jsx'
import { fetchCurrentWeather, geocodeCity, validateCoordinates } from './weather.js'

const DEFAULT_PLACE = { name: 'Seoul', latitude: 37.5665, longitude: 126.978 }

export default function App() {
  // `place` is the one source of truth: changing it re-runs the fetch effect.
  const [place, setPlace] = useState(DEFAULT_PLACE)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lookingUp, setLookingUp] = useState(false)

  // useEffect fetch: runs when the coordinates change, shows a loading state and handles errors.
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetchCurrentWeather(place, controller.signal)
      .then((data) => setWeather(data))
      .catch((err) => {
        if (err.name === 'AbortError') return
        setWeather(null)
        setError(err.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    // cleanup: cancel the in-flight request if the coordinates change again or the component unmounts
    return () => controller.abort()
  }, [place.latitude, place.longitude]) // eslint-disable-line react-hooks/exhaustive-deps

  async function searchCity(city) {
    if (!city.trim()) {
      setError('Type a city name first.')
      return
    }
    setLookingUp(true)
    try {
      setPlace(await geocodeCity(city.trim()))
    } catch (err) {
      setWeather(null)
      setError(err.message)
    } finally {
      setLookingUp(false)
    }
  }

  function searchCoordinates(latitude, longitude) {
    const problem = validateCoordinates(latitude, longitude)
    if (problem) {
      setWeather(null)
      setError(problem)
      return
    }
    const lat = Number(latitude)
    const lon = Number(longitude)
    setPlace({ name: `${lat}, ${lon}`, latitude: lat, longitude: lon })
  }

  // Bonus: auto-detect the user's location with navigator.geolocation.
  function useMyLocation() {
    if (!navigator.geolocation) {
      setWeather(null)
      setError('Geolocation is not supported by this browser.')
      return
    }
    setLookingUp(true)
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLookingUp(false)
        setPlace({ name: 'Your location', latitude: coords.latitude, longitude: coords.longitude })
      },
      (err) => {
        setLookingUp(false)
        setWeather(null)
        setError(err.code === err.PERMISSION_DENIED ? 'Location permission was denied.' : 'Could not detect your location.')
      },
    )
  }

  return (
    <main className="page">
      <h1>Weather Dashboard</h1>
      <p className="muted">Week 12 (Friday) React Effects homework. Data from the free Open-Meteo API.</p>
      <SearchForm
        onCitySearch={searchCity}
        onCoordinateSearch={searchCoordinates}
        onUseMyLocation={useMyLocation}
        busy={lookingUp}
      />
      <WeatherCard placeName={place.name} weather={weather} loading={loading || lookingUp} error={error} />
    </main>
  )
}
