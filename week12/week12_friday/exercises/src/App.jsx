import { useState } from 'react'
import TitleEditor from './components/TitleEditor.jsx'
import UserProfile from './components/UserProfile.jsx'
import Stopwatch from './components/Stopwatch.jsx'

export default function App() {
  // Lets you unmount TitleEditor to see its cleanup reset the tab title to "WebPro".
  const [showEditor, setShowEditor] = useState(true)

  return (
    <main className="page">
      <h1>React Effects: Practice Exercises</h1>
      <p className="muted">Week 12 (Friday), K0126002 Web Programming.</p>

      <section className="card" aria-labelledby="ex1">
        <h2 id="ex1">Exercise 1: Page title sync</h2>
        <button type="button" className="button ghost" onClick={() => setShowEditor((v) => !v)}>
          {showEditor ? 'Unmount editor' : 'Mount editor'}
        </button>
        {showEditor && <TitleEditor />}
      </section>

      <section className="card" aria-labelledby="ex2">
        <h2 id="ex2">Exercise 2: Fetch a user from an API</h2>
        <UserProfile />
      </section>

      <section className="card" aria-labelledby="ex3">
        <h2 id="ex3">Exercise 3: Stopwatch with cleanup</h2>
        <Stopwatch />
      </section>
    </main>
  )
}
