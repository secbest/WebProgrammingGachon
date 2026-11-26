import { useState } from 'react'

const FIELDS = [
  { name: 'name', label: 'Name' },
  { name: 'email', label: 'Email' },
  { name: 'message', label: 'Message' },
]

// Exercise 2: Name / Email / Message, validated on submit with an error next to each field.
export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submittedName, setSubmittedName] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
    setErrors((p) => ({ ...p, [name]: '' })) // clear that field's error while typing
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errs.email = 'Enter a valid email address'
    if (!form.message.trim()) errs.message = 'Message is required'
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setSubmittedName(form.name.trim())
    setForm({ name: '', email: '', message: '' }) // reset the form
    setErrors({})
  }

  if (submittedName) {
    return (
      <div>
        <p role="status">Thank you, {submittedName}! We'll be in touch.</p>
        <button type="button" className="button ghost" onClick={() => setSubmittedName(null)}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {FIELDS.map(({ name, label }) => (
        <div key={name} className="field">
          <label htmlFor={`contact-${name}`}>{label}</label>
          {name === 'message' ? (
            <textarea
              id={`contact-${name}`}
              name={name}
              value={form[name]}
              onChange={handleChange}
              rows={4}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
            />
          ) : (
            <input
              id={`contact-${name}`}
              name={name}
              type={name === 'email' ? 'email' : 'text'}
              value={form[name]}
              onChange={handleChange}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
            />
          )}
          {errors[name] && (
            <p id={`contact-${name}-error`} className="error small">
              {errors[name]}
            </p>
          )}
        </div>
      ))}
      <button type="submit" className="button">
        Send
      </button>
    </form>
  )
}
