import { useState } from 'react'
import Field from './Field.jsx'
import StepProgress from './StepProgress.jsx'
import { ROLES, STEPS, validateStep } from '../validate.js'

const INITIAL = {
  name: '',
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
  role: '',
  newsletter: false,
}

export default function Wizard() {
  // One object holds the data of ALL steps, so "Previous" never loses what was entered.
  const [values, setValues] = useState(INITIAL)
  const [touched, setTouched] = useState({})
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  const errors = validateStep(step, values)
  const stepValid = Object.keys(errors).length === 0 // "Next" stays disabled until this is true
  const isLast = step === STEPS.length - 1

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
    if (!stepValid) return
    const { confirmPassword, ...fullFormObject } = values // the confirm field is only a check, not data
    console.log(fullFormObject)
    setDone(true)
  }

  function restart() {
    setValues(INITIAL)
    setTouched({})
    setStep(0)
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

  const inputProps = { name: undefined, onChange: handleChange, onBlur: handleBlur }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Registration">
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
              <input {...a11y} {...inputProps} name="password" type="password" value={values.password} autoComplete="new-password" />
            )}
          </Field>
          <Field id="confirmPassword" label="Confirm password" error={errors.confirmPassword} touched={touched.confirmPassword}>
            {(a11y) => (
              <input
                {...a11y}
                {...inputProps}
                name="confirmPassword"
                type="password"
                value={values.confirmPassword}
                autoComplete="new-password"
              />
            )}
          </Field>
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
              <dt>Username</dt>
              <dd>{values.username}</dd>
              <dt>Password</dt>
              <dd>{'•'.repeat(values.password.length)}</dd>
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
