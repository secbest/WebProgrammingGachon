import { useState } from 'react'

// Skills as tags. Type a skill and press Enter (or click Add) to add it; click x to remove it.
export default function SkillTags({ skills, onChange }) {
  const [draft, setDraft] = useState('')

  function add() {
    const skill = draft.trim()
    if (skill && !skills.some((s) => s.toLowerCase() === skill.toLowerCase())) onChange([...skills, skill])
    setDraft('')
  }

  return (
    <fieldset className="field skills-box">
      <legend>Skills</legend>
      <div className="row">
        <label className="sr-only" htmlFor="skill-input">
          Add a skill
        </label>
        <input
          id="skill-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault() // Enter adds a tag, it must not submit the form
              add()
            }
          }}
          placeholder="e.g. React, then press Enter"
          aria-describedby="skill-hint"
        />
        <button type="button" className="button ghost" onClick={add} disabled={!draft.trim()}>
          Add skill
        </button>
      </div>
      <p id="skill-hint" className="muted small">
        Press Enter or click Add. Use the x on a tag to remove it. {skills.length} added.
      </p>
      {skills.length > 0 && (
        <ul className="tags" aria-label="Skills">
          {skills.map((skill) => (
            <li key={skill} className="tag">
              [{skill}]
              <button type="button" className="tag-x" onClick={() => onChange(skills.filter((s) => s !== skill))}>
                <span aria-hidden="true">x</span>
                <span className="sr-only">Remove {skill}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  )
}
