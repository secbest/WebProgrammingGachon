# Node.js Lab: a simple server (Week 14 Friday, slide 45)

A small web server built with Node's own `http` module (no Express).

**Live server (deployed on Render):** https://node-lab-6q8w.onrender.com/  (try `/time`, `/data?limit=2`, `/health`; free hosting, so the first request after a quiet period can take up to a minute)
**Live tester page:** https://secbest.github.io/WebProgrammingGachon/week14/week14_friday/node-lab/demo/index.html (calls the deployed server and shows each real answer).
To deploy your own copy, see [`../DEPLOY.md`](../DEPLOY.md) (Render, free, about five minutes).

## The six lab steps (+ bonus)

| # | Step | Where |
|---|---|---|
| 1 | `mkdir node-lab && cd node-lab` | this folder |
| 2 | `npm init -y` creates `package.json` | `package.json` |
| 3 | `server.js` using the `http` module | `server.js` |
| 4 | Routes: `GET /` -> "Welcome", `GET /time` -> current time, 404 for the rest | `src/app.js` |
| 5 | `"start": "node server.js"` script | `package.json` |
| 6 | Install `dotenv`, read `PORT` from `.env` | `src/config.js`, `.env.example` |
| ★ | Bonus: read a JSON file with `fs` and return it at `GET /data` | `src/app.js`, `data/data.json` |

## Run it

```
npm install
copy .env.example .env      (macOS/Linux: cp .env.example .env)
npm start
```

Then open http://localhost:3000 (or use `curl`). The port comes from `.env`; without a `.env` file it defaults to 3000.
`npm run dev` restarts the server whenever a file changes.

## What it returns (real output)

```
GET /                    200  text/plain       Welcome
GET /time                200  application/json {"time":"2026-12-07T09:03:57.182Z"}
GET /time?tz=Asia/Seoul  200  application/json {"time":"...","timezone":"Asia/Seoul","local":"Monday, 7 December 2026 at 18:03:57"}
GET /other               404  text/plain       Not Found
POST /                   405  text/plain       Method Not Allowed   (Allow: GET, HEAD)
GET /data?limit=2        200  application/json {"title":"Courses I am taking at Gachon University", ... "items":[2 items], "total":5}
GET /health              200  application/json {"status":"ok","uptimeSeconds":1}
```

The server prints one log line per request:

```
2026-12-07T09:03:57.173Z  GET /  200  3ms
2026-12-07T09:03:57.209Z  GET /other  404  0ms
```

## What I added beyond the lab

- **Structure:** `server.js` only starts the server; the routes live in `src/app.js` (`createApp()`), the port logic in `src/config.js`, and the response helpers in `src/respond.js`
- **`/time?tz=Asia/Seoul`:** adds the local time for any IANA time zone; an unknown zone answers `400` with a helpful message
- **`/data?limit=2`:** trims the list; a bad `limit` is a `400`. A missing or broken data file is a `500` (it is the server's file, not the user's mistake), and the file is read with async `fs.promises.readFile`, so a slow disk does not block other requests
- **405 Method Not Allowed** with an `Allow` header when you `POST` to a known route; unknown paths stay `404 Not Found`
- **`GET /health`** with the uptime, a common check for hosting services
- **Safe configuration:** an invalid `PORT` (`abc`, `70000`) stops the server with a clear message and exit code 1; "port already in use" is explained; `.env` is git-ignored and `.env.example` is committed
- **Request logging** (method, path, status, time)
- **Safety net:** an unexpected error becomes a `500` response instead of crashing the process; `Ctrl+C` shuts down gracefully
- **CORS:** a page on another address (the live tester on github.io) may read the answers; `Access-Control-Expose-Headers: Allow` lets it see the `Allow` header of a 405 too. Set `ALLOWED_ORIGINS` to restrict it
- **Tests:** `npm test` runs 12 tests with Node's built-in test runner against a real server on a random free port (no extra libraries)

## Project layout

```
node-lab/
  server.js          starts the server
  src/app.js         routes and request handler
  src/config.js      dotenv + PORT validation
  src/respond.js     sendText / sendJson helpers
  data/data.json     the file served by GET /data
  test/server.test.js
  .env.example       copy to .env
  .gitignore         node_modules/ and .env
```
