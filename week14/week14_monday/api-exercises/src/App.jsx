import Exercise1 from './pages/Exercise1.jsx'
import Exercise2 from './pages/Exercise2.jsx'
import Exercise3 from './pages/Exercise3.jsx'
import Exercise4 from './pages/Exercise4.jsx'

export default function App() {
  return (
    <main className="page">
      <h1>API Integration: Practice Exercises</h1>
      <p className="muted">
        Week 14 Monday, K0126002 Web Programming. Each exercise has the question, the answer and a live demo. Data comes from the
        free <code>jsonplaceholder.typicode.com</code> API.
      </p>
      <Exercise1 />
      <Exercise2 />
      <Exercise3 />
      <Exercise4 />
    </main>
  )
}
