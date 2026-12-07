// Exercise 1: What is the main difference between readFileSync and readFile?
//
// Answer: readFileSync is SYNCHRONOUS. It blocks the whole Node.js process until the file has been read, and all other
// code (other requests, timers) waits. readFile (or fs/promises readFile with await) is ASYNCHRONOUS: it starts the
// read and immediately returns control to the event loop, so Node can handle other work while the disk is busy.
// In a server, use the async version so one slow read does not freeze every user.

const fs = require('fs')
const fsp = require('fs/promises')
const os = require('os')
const path = require('path')

const file = path.join(os.tmpdir(), 'node-exercise-1-big-file.txt')
fs.writeFileSync(file, 'x'.repeat(60 * 1024 * 1024)) // a 60 MB file, so the read takes a visible amount of time

// A "heartbeat": an interval that should tick every millisecond. If it stops ticking, the event loop is blocked.
function startHeartbeat() {
  let ticks = 0
  const timer = setInterval(() => ticks++, 1)
  return () => {
    clearInterval(timer)
    return ticks
  }
}

async function main() {
  console.log('Exercise 1: readFileSync vs readFile\n')

  // 1) Order of the log lines
  console.log('--- order of execution ---')
  console.log('A. before readFile')
  const done = new Promise((resolve) => {
    fs.readFile(file, () => {
      console.log('D. readFile finished (callback runs later)')
      resolve()
    })
  })
  console.log('B. right after calling readFile: it did NOT wait for the file')
  await done

  console.log('A. before readFileSync')
  fs.readFileSync(file)
  console.log('B. after readFileSync: it waited, nothing else could run in between\n')

  // 2) Proof with the heartbeat
  console.log('--- is the event loop blocked while reading? ---')
  let stop = startHeartbeat()
  const t1 = process.hrtime.bigint()
  fs.readFileSync(file)
  const syncMs = Number(process.hrtime.bigint() - t1) / 1e6
  await new Promise((resolve) => setTimeout(resolve, 0)) // let a queued tick run, if any could
  const syncTicks = stop()

  stop = startHeartbeat()
  const t2 = process.hrtime.bigint()
  await fsp.readFile(file)
  const asyncMs = Number(process.hrtime.bigint() - t2) / 1e6
  const asyncTicks = stop()

  console.log(`readFileSync     took ${syncMs.toFixed(0).padStart(4)} ms, the heartbeat ticked ${syncTicks} time(s)   <- frozen`)
  console.log(`await readFile   took ${asyncMs.toFixed(0).padStart(4)} ms, the heartbeat ticked ${asyncTicks} time(s)   <- kept running`)
  console.log(asyncTicks > syncTicks ? '\nConfirmed: the async read let Node keep working.' : '\n(The file was read too fast to show a difference on this machine.)')

  fs.rmSync(file, { force: true })
}

main()
