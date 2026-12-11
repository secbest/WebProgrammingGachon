const path = require('path')

// Step 6: dotenv reads key=value lines from the .env file into process.env.
// If there is no .env file it silently does nothing, so the defaults below still work.
require('dotenv').config({ quiet: true })

const DEFAULT_PORT = 3000

// PORT comes from .env (or the real environment). Anything that is not a valid port stops the server with a clear
// message, instead of Node crashing later with a confusing error.
function readPort(raw = process.env.PORT) {
  if (raw === undefined || raw === '') return DEFAULT_PORT
  const port = Number(raw)
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error(`Invalid PORT "${raw}" in .env: use a whole number from 0 to 65535.`)
  }
  return port
}

// Which websites may call this API from a browser (CORS). By default ANY site may: every route is a harmless read-only GET,
// so a live demo page on github.io can talk to a deployed copy of the server. Set ALLOWED_ORIGINS=https://a.com,https://b.com
// in .env (or the hosting service's settings) to restrict it.
function readOrigins(raw = process.env.ALLOWED_ORIGINS) {
  if (!raw || raw.trim() === '*') return null // null = allow every origin
  return raw.split(',').map((o) => o.trim()).filter(Boolean)
}

const DATA_FILE = path.join(__dirname, '..', 'data', 'data.json')

module.exports = { DEFAULT_PORT, DATA_FILE, readPort, readOrigins }
