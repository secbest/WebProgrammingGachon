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

const DATA_FILE = path.join(__dirname, '..', 'data', 'data.json')

module.exports = { DEFAULT_PORT, DATA_FILE, readPort }
