import Wizard from './components/Wizard.jsx'

export default function App() {
  return (
    <main className="page">
      <h1>Multi-Step Registration</h1>
      <p className="muted">Week 13 (Monday) code challenge, K0126002 Web Programming.</p>
      <section className="card" aria-label="Registration wizard">
        <Wizard />
      </section>
    </main>
  )
}
