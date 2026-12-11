const fs = require('fs/promises')
const { DATA_FILE, readOrigins } = require('./config')
const { sendJson, sendText } = require('./respond')

// The request handler lives here (not in server.js) so the tests can use it without opening a fixed port.
// Routes asked for by the lab:  GET /  ->  "Welcome"     GET /time  ->  current time as JSON     anything else  ->  404
// Bonus:                        GET /data  ->  a JSON file read with fs
// Extras:                       GET /health, ?tz= on /time, ?limit= on /data, 405 for other methods, request logging.

const startedAt = Date.now()

const routes = {
  '/': (req, res) => sendText(res, 200, 'Welcome'),

  '/time': (req, res, url) => {
    const now = new Date()
    const body = { time: now.toISOString() } // e.g. { "time": "2026-11-27T09:30:00.000Z" }

    const tz = url.searchParams.get('tz')
    if (tz) {
      try {
        body.timezone = tz
        body.local = new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeStyle: 'medium', timeZone: tz }).format(now)
      } catch {
        return sendJson(res, 400, { error: `Unknown time zone "${tz}". Try Asia/Seoul or UTC.` })
      }
    }
    sendJson(res, 200, body)
  },

  '/health': (req, res) => sendJson(res, 200, { status: 'ok', uptimeSeconds: Math.round((Date.now() - startedAt) / 1000) }),

  // Bonus: read a JSON file with fs. readFile (async) does not block the server while the disk is busy, which is the
  // difference between readFile and readFileSync in Practice Exercise 1.
  '/data': async (req, res, url, options) => {
    let limit = Infinity
    if (url.searchParams.has('limit')) {
      limit = Number(url.searchParams.get('limit'))
      if (!Number.isInteger(limit) || limit < 1) return sendJson(res, 400, { error: '"limit" must be a whole number of 1 or more.' })
    }

    let json
    try {
      json = JSON.parse(await fs.readFile(options.dataFile, 'utf8'))
    } catch (err) {
      // The data file belongs to the server, so a missing or broken file is the server's problem: 500, not 404.
      const message = err.code === 'ENOENT' ? 'The data file is missing on the server.' : 'The data file is not valid JSON.'
      return sendJson(res, 500, { error: message })
    }

    if (Array.isArray(json.items)) json = { ...json, items: json.items.slice(0, limit), total: json.items.length }
    sendJson(res, 200, json)
  },
}

function createApp({ dataFile = DATA_FILE, logger = console.log, origins = readOrigins() } = {}) {
  return async function handle(req, res) {
    const started = Date.now()
    const url = new URL(req.url, 'http://localhost')

    // One log line per request, written when the response has been sent (so the status code is known).
    res.on('finish', () => logger(`${new Date().toISOString()}  ${req.method} ${url.pathname}  ${res.statusCode}  ${Date.now() - started}ms`))

    // CORS: lets a web page on another address (the live demo on github.io) read the answers in the browser.
    const origin = req.headers.origin
    const allowed = origins === null || (origin && origins.includes(origin))
    if (allowed) {
      res.setHeader('Access-Control-Allow-Origin', origins === null ? '*' : origin)
      if (origins !== null) res.setHeader('Vary', 'Origin')
      res.setHeader('Access-Control-Expose-Headers', 'Allow') // otherwise the browser hides the Allow header of a 405 answer from the page
    }

    try {
      const route = routes[url.pathname]
      if (req.method === 'OPTIONS') { // the browser's "may I?" check
        res.writeHead(204, { 'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS', 'Access-Control-Max-Age': '600' })
        return res.end()
      }
      if (!route) return sendText(res, 404, 'Not Found')
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return sendText(res, 405, 'Method Not Allowed', { Allow: 'GET, HEAD' })
      }
      await route(req, res, url, { dataFile })
    } catch (err) {
      // Last safety net: an unexpected bug becomes a 500 response instead of a crashed server.
      console.error(err)
      if (!res.headersSent) sendText(res, 500, 'Internal Server Error')
      else res.end()
    }
  }
}

module.exports = { createApp }
