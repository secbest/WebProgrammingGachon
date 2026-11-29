import { useEffect, useState } from 'react'
import Field from './Field.jsx'
import StepProgress from './StepProgress.jsx'
import { ROLES, STEPS, firstInvalidStep, passwordStrength, validateStep } from '../validate.js'

const INITIAL = {
  name: '',
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
  role: '',
  newsletter: false,
}

// Extra feature: progress is saved in localStorage so a refresh does not lose it.
// Passwords are deliberately NEVER saved, so a restored session asks for them again.
const STORAGE_KEY = 'registration-wizard-progress'
const SAVED_FIELDS = ['name', 'email', 'username', 'role', 'newsletter']

function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!saved || typeof saved !== 'object') return null
    const values = { ...INITIAL }
    SAVED_FIELDS.forEach((key) => {
      if (saved.values && key in saved.values) values[key] = saved.values[key]
    })
    // Steps 2+ need the password, which is not saved: resume at most at step 2.
    return { values, step: Math.min(Number(saved.step) || 0, 1) }
  } catch {
    return null
  }
}

function persist(values, step) {
  try {
    const safe = Object.fromEntries(SAVED_FIELDS.map((key) => [key, values[key]]))
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ values: safe, step }))
  } catch {
    /* storage unavailable (private mode): the wizard still works, it just won't remember */
  }
}

function clearSaved() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
}

export default function Wizard() {
  const [saved] = useState(loadSaved) // read once on first render
  // One object holds the data of ALL steps, so "Previous" never loses what was entered.
  const [values, setValues] = useState(saved ? saved.values : INITIAL)
  const [step, setStep] = useState(saved ? saved.step : 0)
  const [touched, setTouched] = useState({})
  const [showPasswords, setShowPasswords] = useState(false)
  const [restored, setRestored] = useState(Boolean(saved && (saved.step > 0 || saved.values.name || saved.values.email)))
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!done) persist(values, step)
  }, [values, step, done])

  const errors = validateStep(step, values)
  const stepValid = Object.keys(errors).length === 0 // "Next" stays disabled until this is true
  const isLast = step === STEPS.length - 1
  const strength = passwordStrength(values.password)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    setTouched((prev) => ({ ...prev, [name]: true }))
  }
  const handleBlur = (e) => setTouched((prev) => ({ ...prev, [e.target.name]: true }))

  function handleSubmit(e) {
    e.preventDefault()
    if (!isLast) {
      if (stepValid) setStep((s) => s + 1)
      return
    }
    // The summary lets you jump back and edit, so re-check every step before the final submit.
    const bad = firstInvalidStep(values)
    if (bad !== -1 && bad !== step) {
      setStep(bad)
      return
    }
    if (!stepValid) return
    const { confirmPassword, ...fullFormObject } = values // the confirm field is only a check, not data
    console.log(fullFormObject)
    clearSaved()
    setDone(true)
  }

  function restart() {
    clearSaved()
    setValues(INITIAL)
    setTouched({})
    setStep(0)
    setRestored(false)
    setDone(false)
  }

  if (done) {
    return (
      <div role="status">
        <h2>Registration complete</h2>
        <p>
          Welcome, {values.name.trim()}! The form data was logged to the browser console (open DevTools to see it).
        </p>
        <button type="button" className="button ghost" onClick={restart}>
          Start again
        </button>
      </div>
    )
  }

  const inputProps = { onChange: handleChange, onBlur: handleBlur }
  const passwordType = showPasswords ? 'text' : 'password'

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Registration">
      {restored && (
        <p className="notice" role="status">
          Welcome back! Your earlier progress was restored (passwords are never saved).{' '}
          <button type="button" className="link-btn" onClick={restart}>
            Start over
          </button>
        </p>
      )}

      <StepProgress step={step} />

      {step === 0 && (
        <>
          <Field id="name" label="Name" error={errors.name} touched={touched.name}>
            {(a11y) => <input {...a11y} {...inputProps} name="name" value={values.name} autoComplete="name" />}
          </Field>
          <Field id="email" label="Email" error={errors.email} touched={touched.email}>
            {(a11y) => <input {...a11y} {...inputProps} name="email" type="email" value={values.email} autoComplete="email" />}
          </Field>
        </>
      )}

      {step === 1 && (
        <>
          <Field id="username" label="Username" error={errors.username} touched={touched.username}>
            {(a11y) => <input {...a11y} {...inputProps} name="username" value={values.username} autoComplete="username" />}
          </Field>
          <Field id="password" label="Password" error={errors.password} touched={touched.password}>
            {(a11y) => (
              <input {...a11y} {...inputProps} name="password" type={passwordType} value={values.password} autoComplete="new-password" />
            )}
          </Field>
          {values.password && (
            <div className="strength" role="status">
              <span className={`strength-bar s${strength.score}`} aria-hidden="true" />
              <span>Password strength: {strength.label}</span>
            </div>
          )}
          <Field id="confirmPassword" label="Confirm password" error={errors.confirmPassword} touched={touched.confirmPassword}>
            {(a11y) => (
              <input
                {...a11y}
                {...inputProps}
                name="confirmPassword"
                type={passwordType}
                value={values.confirmPassword}
                autoComplete="new-password"
              />
            )}
          </Field>
          <label className="check">
            <input type="checkbox" checked={showPasswords} onChange={(e) => setShowPasswords(e.target.checked)} />
            Show passwords
          </label>
        </>
      )}

      {step === 2 && (
        <>
          <fieldset className="field">
            <legend>Role</legend>
            <div className="radios">
              {ROLES.map((role) => (
                <label key={role} className="check">
                  <input type="radio" name="role" value={role} checked={values.role === role} onChange={handleChange} />
                  {role}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="check">
            <input type="checkbox" name="newsletter" checked={values.newsletter} onChange={handleChange} />
            Subscribe to newsletter
          </label>

          <section className="summary" aria-label="Review summary">
            <h3>Review summary</h3>
            <dl>
              <dt>Name</dt>
              <dd>{values.name.trim()}</dd>
              <dt>Email</dt>
              <dd>{values.email.trim()}</dd>
              <dt className="edit-row">
                <button type="button" className="link-btn" onClick={() => setStep(0)}>
                  Edit personal info
                </button>
              </dt>
              <dd />
              <dt>Username</dt>
              <dd>{values.username}</dd>
              <dt>Password</dt>
              <dd>{'•'.repeat(values.password.length) || 'Not set'}</dd>
              <dt className="edit-row">
                <button type="button" className="link-btn" onClick={() => setStep(1)}>
                  Edit account
                </button>
              </dt>
              <dd />
              <dt>Role</dt>
              <dd>{values.role || 'Not chosen yet'}</dd>
              <dt>Newsletter</dt>
              <dd>{values.newsletter ? 'Yes' : 'No'}</dd>
            </dl>
          </section>
        </>
      )}

      <div className="row nav">
        <button type="button" className="button dark" onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
          Previous
        </button>
        <button type="submit" className="button" disabled={!stepValid}>
          {isLast ? 'Submit' : stepValid ? 'Next' : 'Next (disabled)'}
        </button>
      </div>
      {!stepValid && <p className="muted small hint">Next stays disabled until the step is valid.</p>}
    </form>
  )
}
