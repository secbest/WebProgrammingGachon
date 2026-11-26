import { useState } from 'react'

const RATINGS = [
  { value: '5', label: '★★★★★' },
  { value: '4', label: '★★★★' },
  { value: '3', label: '★★★' },
]
const TOPICS = ['HTML', 'CSS', 'JavaScript', 'Git', 'React']
const COMMENT_MAX = 300

const EMPTY = { name: '', studentId: '', rating: '', topics: [], comments: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Student name is required.'
  if (!v.studentId.trim()) e.studentId = 'Student ID is required.'
  else if (!/^\d{8}$/.test(v.studentId.trim())) e.studentId = 'Student ID must be exactly 8 digits.'
  if (!v.rating) e.rating = 'Please choose a rating.'
  return e
}

export default function FeedbackForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [thanksName, setThanksName] = useState(null)

  // Bonus: the submit button is disabled while any required field is empty.
  const requiredFilled = values.name.trim() && values.studentId.trim() && values.rating

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleChange = (e) => setField(e.target.name, e.target.name === 'comments' ? e.target.value.slice(0, COMMENT_MAX) : e.target.value)

  function toggleTopic(topic, checked) {
    setField('topics', checked ? [...values.topics, topic] : values.topics.filter((t) => t !== topic))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setThanksName(values.name.trim())
    setValues(EMPTY)
  }

  if (thanksName) {
    return (
      <div role="status">
        <h2>Thank you, {thanksName}!</h2>
        <p>Your feedback has been submitted.</p>
        <button type="button" className="button ghost" onClick={() => setThanksName(null)}>
          Submit another response
        </button>
      </div>
    )
  }

  const a11y = (name) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `error-${name}` : undefined,
  })
  const err = (name) =>
    errors[name] ? (
      <p id={`error-${name}`} className="error small">
        {errors[name]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Course feedback">
      <div className="field">
        <label htmlFor="name">Student name</label>
        <input id="name" name="name" value={values.name} onChange={handleChange} autoComplete="name" {...a11y('name')} />
        {err('name')}
      </div>

      <div className="field">
        <label htmlFor="studentId">Student ID (8 digits)</label>
        <input
          id="studentId"
          name="studentId"
          value={values.studentId}
          onChange={handleChange}
          inputMode="numeric"
          maxLength={8}
          {...a11y('studentId')}
        />
        {err('studentId')}
      </div>

      <fieldset className="field">
        <legend>Rating</legend>
        <div className="radios">
          {RATINGS.map(({ value, label }) => (
            <label key={value} className="check">
              <input type="radio" name="rating" value={value} checked={values.rating === value} onChange={handleChange} />
              <span aria-hidden="true">{label}</span>
              <span className="sr-only">{value} stars</span>
            </label>
          ))}
        </div>
        {err('rating')}
      </fieldset>

      <fieldset className="field">
        <legend>Topics covered well (optional)</legend>
        <div className="radios">
          {TOPICS.map((topic) => (
            <label key={topic} className="check">
              <input type="checkbox" checked={values.topics.includes(topic)} onChange={(e) => toggleTopic(topic, e.target.checked)} />
              {topic}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="comments">Comments (max {COMMENT_MAX} characters)</label>
        <textarea
          id="comments"
          name="comments"
          rows={4}
          maxLength={COMMENT_MAX}
          value={values.comments}
          onChange={handleChange}
        />
        <p className={COMMENT_MAX - values.comments.length < 30 ? 'count low' : 'count'} aria-live="polite">
          {values.comments.length} / {COMMENT_MAX}
        </p>
      </div>

      <button type="submit" className="button" disabled={!requiredFilled}>
        Submit feedback
      </button>
      {!requiredFilled && <p className="muted small hint">Fill in your name, student ID and rating to enable Submit.</p>}
    </form>
  )
}
