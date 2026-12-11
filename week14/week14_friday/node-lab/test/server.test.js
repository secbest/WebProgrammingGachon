const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const http = require('http')
const fs = require('fs')
const os = require('os')
const path = require('path')
const { createApp } = require('../src/app')
const { readPort, readOrigins } = require('../src/config')

// Each test talks to a real server on a random free port (listen(0)), so nothing here needs port 3000 to be free.
const quiet = () => {}
let server, base, tmp

before(async () => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'node-lab-'))
  server = http.createServer(createApp({ logger: quiet }))
  await new Promise((resolve) => server.listen(0, resolve))
  base = `http://localhost:${server.address().port}`
})

after(() => {
  server.close()
  fs.rmSync(tmp, { recursive: true, force: true })
})

test('GET / answers 200 "Welcome"', async () => {
  const res = await fetch(`${base}/`)
  assert.equal(res.status, 200)
  assert.equal(await res.text(), 'Welcome')
})

test('GET /time answers 200 with the current time as JSON', async () => {
  const before = Date.now()
  const res = await fetch(`${base}/time`)
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-type'), /application\/json/)
  const body = await res.json()
  assert.ok(Math.abs(new Date(body.time).getTime() - before) < 5000, 'time should be "now"')
})

test('GET /time?tz=Asia/Seoul adds the local time, a bad zone is a 400', async () => {
  const ok = await (await fetch(`${base}/time?tz=Asia/Seoul`)).json()
  assert.equal(ok.timezone, 'Asia/Seoul')
  assert.ok(ok.local.length > 10)
  const bad = await fetch(`${base}/time?tz=Mars/Base`)
  assert.equal(bad.status, 400)
})

test('any other path answers 404 "Not Found"', async () => {
  const res = await fetch(`${base}/other`)
  assert.equal(res.status, 404)
  assert.equal(await res.text(), 'Not Found')
})

test('other methods on a known route answer 405 with an Allow header', async () => {
  const res = await fetch(`${base}/`, { method: 'POST' })
  assert.equal(res.status, 405)
  assert.equal(res.headers.get('allow'), 'GET, HEAD')
})

test('GET /health reports ok', async () => {
  const body = await (await fetch(`${base}/health`)).json()
  assert.equal(body.status, 'ok')
})

test('GET /data returns the JSON file (bonus), ?limit= trims the list', async () => {
  const all = await (await fetch(`${base}/data`)).json()
  assert.equal(all.items.length, all.total)
  const two = await (await fetch(`${base}/data?limit=2`)).json()
  assert.equal(two.items.length, 2)
  assert.equal(two.total, all.total)
  assert.equal((await fetch(`${base}/data?limit=zero`)).status, 400)
})

test('GET /data is a 500 when the file is missing or not valid JSON', async () => {
  const brokenFile = path.join(tmp, 'broken.json')
  fs.writeFileSync(brokenFile, '{ not json')
  for (const dataFile of [path.join(tmp, 'missing.json'), brokenFile]) {
    const s = http.createServer(createApp({ dataFile, logger: quiet }))
    await new Promise((resolve) => s.listen(0, resolve))
    const res = await fetch(`http://localhost:${s.address().port}/data`)
    assert.equal(res.status, 500)
    assert.ok((await res.json()).error)
    s.close()
  }
})

test('CORS: by default any page may read the answers (read-only demo API); OPTIONS answers 204', async () => {
  const res = await fetch(`${base}/time`, { headers: { Origin: 'https://secbest.github.io' } })
  assert.equal(res.headers.get('access-control-allow-origin'), '*')
  assert.equal(res.headers.get('access-control-expose-headers'), 'Allow')
  const pre = await fetch(`${base}/time`, { method: 'OPTIONS' })
  assert.equal(pre.status, 204)
})

test('CORS: with ALLOWED_ORIGINS only the listed site is allowed', async () => {
  const s = http.createServer(createApp({ logger: quiet, origins: ['https://secbest.github.io'] }))
  await new Promise((resolve) => s.listen(0, resolve))
  const url = `http://localhost:${s.address().port}/time`
  assert.equal((await fetch(url, { headers: { Origin: 'https://secbest.github.io' } })).headers.get('access-control-allow-origin'), 'https://secbest.github.io')
  assert.equal((await fetch(url, { headers: { Origin: 'https://evil.example' } })).headers.get('access-control-allow-origin'), null)
  s.close()
})

test('readOrigins: empty or * means every site, a list is split', () => {
  assert.equal(readOrigins(undefined), null)
  assert.equal(readOrigins('*'), null)
  assert.deepEqual(readOrigins('https://a.test, https://b.test'), ['https://a.test', 'https://b.test'])
})

test('readPort: default, valid, and invalid values', () => {
  assert.equal(readPort(undefined), 3000)
  assert.equal(readPort(''), 3000)
  assert.equal(readPort('8080'), 8080)
  assert.throws(() => readPort('abc'), /Invalid PORT/)
  assert.throws(() => readPort('70000'), /Invalid PORT/)
  assert.throws(() => readPort('80.5'), /Invalid PORT/)
})
