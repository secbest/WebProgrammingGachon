// Open-Meteo helpers (free, no API key): https://open-meteo.com/en/docs

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

// WMO weather codes -> description
const WEATHER_CODES = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Heavy drizzle',
  56: 'Freezing drizzle',
  57: 'Heavy freezing drizzle',
  61: 'Light rain',
  63: 'Rain',
  65: 'Heavy rain',
  66: 'Freezing rain',
  67: 'Heavy freezing rain',
  71: 'Light snow',
  73: 'Snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Light rain showers',
  81: 'Rain showers',
  82: 'Violent rain showers',
  85: 'Light snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Thunderstorm with heavy hail',
}

export const describeWeather = (code) => WEATHER_CODES[code] ?? 'Unknown conditions'

// Turns any failure into a message the user can act on.
async function getJson(url, signal) {
  let res
  try {
    res = await fetch(url, { signal })
  } catch (err) {
    if (err.name === 'AbortError') throw err
    throw new Error('Network error: could not reach Open-Meteo. Check your internet connection.')
  }
  if (res.status === 429) throw new Error('Rate limit reached. Please wait a moment and try again.')
  if (!res.ok) {
    let reason = ''
    try {
      reason = (await res.json()).reason
    } catch {
      /* body was not JSON */
    }
    throw new Error(reason || `Open-Meteo returned an error (${res.status}).`)
  }
  return res.json()
}

// City name -> { name, latitude, longitude } using the geocoding endpoint.
export async function geocodeCity(city, signal) {
  const data = await getJson(`${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1`, signal)
  const hit = data.results?.[0]
  if (!hit) throw new Error(`No place found for "${city}".`)
  return { name: [hit.name, hit.country].filter(Boolean).join(', '), latitude: hit.latitude, longitude: hit.longitude }
}

export async function fetchCurrentWeather({ latitude, longitude }, signal) {
  const params = `latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`
  const data = await getJson(`${FORECAST_URL}?${params}`, signal)
  return {
    temperature: data.current.temperature_2m,
    windSpeed: data.current.wind_speed_10m,
    description: describeWeather(data.current.weather_code),
  }
}

export function validateCoordinates(latitude, longitude) {
  const lat = Number(latitude)
  const lon = Number(longitude)
  if (latitude === '' || longitude === '' || Number.isNaN(lat) || Number.isNaN(lon)) {
    return 'Enter both latitude and longitude as numbers.'
  }
  if (lat < -90 || lat > 90) return 'Latitude must be between -90 and 90.'
  if (lon < -180 || lon > 180) return 'Longitude must be between -180 and 180.'
  return null
}
