// Step 3: the server, built with Node's own http module (no Express).
const http = require('http')
const { createApp } = require('./src/app')
const { readPort } = require('./src/config')

let port
try {
  port = readPort()
} catch (err) {
  console.error(err.message)
  process.exit(1)
}

const server = http.createServer(createApp())

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') console.error(`Port ${port} is already in use. Change PORT in .env or stop the other program.`)
  else console.error(err)
  process.exit(1)
})

server.listen(port, () => {
  console.log(`Server running at http://localhost:${server.address().port}`)
  console.log('Try:  GET /   GET /time   GET /data   GET /health      (Ctrl+C to stop)')
})

// Ctrl+C: stop accepting new requests, let running ones finish, then exit.
function shutdown(signal) {
  console.log(`\n${signal} received, shutting down...`)
  server.close(() => process.exit(0))
  setTimeout(() => process.exit(1), 5000).unref() // do not hang forever on a stuck connection
}
process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
