import { useEffect, useState } from 'react'

// Exercise 3: setInterval inside useEffect, cleared in the cleanup so no interval leaks.
export default function Stopwatch() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const [message, setMessage] = useState('Timer is stopped.') // notification shown when a button is clicked

  const start = () => {
    setRunning(true)
    setMessage('Timer started.')
  }
  const stop = () => {
    setRunning(false)
    setMessage(`Timer stopped at ${seconds}s.`)
  }
  const reset = () => {
    setRunning(false)
    setSeconds(0)
    setMessage('Timer reset.')
  }

  useEffect(() => {
    if (!running) return // do nothing when stopped

    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id) // cleanup when running changes or unmounts
  }, [running])

  return (
    <div>
      <p className="big" role="timer" aria-live="off">
        {seconds}s
      </p>
      <p className={running ? 'notice running' : 'notice'} role="status">
        {message}
      </p>
      <button type="button" className="button" onClick={start}>
        Start
      </button>
      <button type="button" className="button ghost" onClick={stop}>
        Stop
      </button>
      <button
        type="button"
        className="button ghost"
        onClick={reset}
      >
        Reset
      </button>
    </div>
  )
}
