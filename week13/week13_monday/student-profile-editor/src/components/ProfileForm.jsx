import { useState } from 'react'
import SkillTags from './SkillTags.jsx'
import { BIO_MAX, MAJORS, YEARS, validatePhotoFile, validateProfile } from '../validate.js'

const EMPTY = { name: '', studentId: '', major: '', year: '', bio: '', photo: '', skills: [] }

// Controlled form: every field lives in `values`; errors are filled on submit and cleared per field while typing.
export default function ProfileForm({ onSubmit }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleChange = (e) => setField(e.target.name, e.target.name === 'bio' ? e.target.value.slice(0, BIO_MAX) : e.target.value)

  // Photo: file input + preview (read as a data URL so the preview card can reuse it).
  function handlePhoto(e) {
    const file = e.target.files[0]
    if (!file) return
    const problem = validatePhotoFile(file)
    if (problem) {
      setField('photo', '')
      setErrors((prev) => ({ ...prev, photo: problem }))
      e.target.value = ''
      return
    }
    const reader = new FileReader()
    reader.onload = () => setField('photo', reader.result)
    reader.readAsDataURL(file)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validateProfile(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.getElementById(`field-${Object.keys(found)[0]}`)?.focus() // jump to the first problem
      return
    }
    onSubmit({ ...values, name: values.name.trim(), studentId: values.studentId.trim() })
  }

  function handleReset() {
    setValues(EMPTY)
    setErrors({})
  }

  const err = (name) =>
    errors[name] ? (
      <p id={`error-${name}`} className="error small">
        {errors[name]}
      </p>
    ) : null
  const aria = (name) => ({ 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `error-${name}` : undefined })

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Student profile editor">
      <div className="field">
        <label htmlFor="field-name">Name</label>
        <input id="field-name" name="name" value={values.name} onChange={handleChange} autoComplete="name" {...aria('name')} />
        {err('name')}
      </div>

      <div className="field">
        <label htmlFor="field-studentId">Student ID (10 digits)</label>
        <input
          id="field-studentId"
          name="studentId"
          value={values.studentId}
          onChange={handleChange}
          inputMode="numeric"
          maxLength={10}
          {...aria('studentId')}
        />
        {err('studentId')}
      </div>

      <div className="field">
        <label htmlFor="field-major">Major</label>
        <select id="field-major" name="major" value={values.major} onChange={handleChange} {...aria('major')}>
          <option value="">Select a major…</option>
          {MAJORS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        {err('major')}
      </div>

      <fieldset className="field" aria-describedby={errors.year ? 'error-year' : undefined}>
        <legend>Year</legend>
        <div className="radios">
          {YEARS.map((y, i) => (
            <label key={y} className="check">
              <input
                id={i === 0 ? 'field-year' : undefined}
                type="radio"
                name="year"
                value={y}
                checked={values.year === y}
                onChange={handleChange}
              />
              Year {y}
            </label>
          ))}
        </div>
        {err('year')}
      </fieldset>

      <div className="field">
        <label htmlFor="field-bio">Bio</label>
        <textarea
          id="field-bio"
          name="bio"
          rows={4}
          maxLength={BIO_MAX}
          value={values.bio}
          onChange={handleChange}
          {...aria('bio')}
        />
        <p className={BIO_MAX - values.bio.length < 20 ? 'count low' : 'count'} aria-live="polite">
          {values.bio.length} / {BIO_MAX}
        </p>
        {err('bio')}
      </div>

      <SkillTags skills={values.skills} onChange={(skills) => setField('skills', skills)} />

      <div className="field">
        <label htmlFor="field-photo">Photo (image, max 2 MB)</label>
        <input id="field-photo" type="file" accept="image/*" onChange={handlePhoto} {...aria('photo')} />
        {values.photo && <img className="photo-preview" src={values.photo} alt="Selected photo preview" />}
        {err('photo')}
      </div>

      <div className="row">
        <button type="submit" className="button">
          Save profile
        </button>
        <button type="button" className="button ghost" onClick={handleReset}>
          Reset
        </button>
      </div>
    </form>
  )
}
