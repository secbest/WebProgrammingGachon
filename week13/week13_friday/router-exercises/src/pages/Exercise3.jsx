import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// The page the form redirects to.
export function Success() {
  return (
    <section className="qa" aria-labelledby="ok">
      <h2 id="ok">Submitted!</h2>
      <p>
        You were sent here with <code>navigate('/success', {'{ replace: true }'})</code>. Press the browser's Back button:
        it skips the form page entirely, because the form's history entry was replaced.
      </p>
      <p>
        <Link to="/ex3">Open the form again</Link>
      </p>
    </section>
  )
}

export default function Exercise3() {
  const navigate = useNavigate()
  const [name, setName] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    // After a successful submit: redirect to /success and replace this entry so Back skips the form.
    navigate('/success', { replace: true })
  }

  return (
    <>
      <h1>Exercise 3</h1>
      <section className="qa" aria-labelledby="q3">
        <h2 id="q3">Redirect after a form submit</h2>
        <p>
          After a form submission succeeds, you want to redirect the user to <code>/success</code> and prevent them from
          going back to the form with the browser back button. What navigation call do you make?
        </p>
        <details open>
          <summary>Show answer</summary>
          <pre>
            <code>{`const navigate = useNavigate()

// After successful submit:
navigate('/success', { replace: true })`}</code>
          </pre>
          <p>
            The <code>replace: true</code> option replaces the current history entry instead of pushing a new one, so
            pressing Back skips the form page entirely.
          </p>
        </details>
        <div className="demo">
          <h3>Try it</h3>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="who">Your name</label>
              <input id="who" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <button type="submit" className="btn" disabled={!name.trim()}>
              Submit
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
