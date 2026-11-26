import FeedbackForm from './components/FeedbackForm.jsx'

export default function App() {
  return (
    <main className="page">
      <h1>Course Feedback Form</h1>
      <p className="muted">Week 13 (Monday) practice challenge, K0126002 Web Programming.</p>
      <section className="card" aria-label="Course feedback">
        <FeedbackForm />
      </section>
    </main>
  )
}
