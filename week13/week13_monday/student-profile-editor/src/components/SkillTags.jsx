import { useState } from 'react'

// Stretch: skills as tags. Press Enter to add, click x to remove.
export default function SkillTags({ skills, onChange }) {
  const [draft, setDraft] = useState('')

  function add() {
    const skill = draft.trim()
    if (skill && !skills.some((s) => s.toLowerCase() === skill.toLowerCase())) onChange([...skills, skill])
    setDraft('')
  }

  return (
    <div className="field">
      <label htmlFor="skill-input">Skills (optional)</label>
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
        placeholder="Type a skill and press Enter"
        aria-describedby="skill-hint"
      />
      <p id="skill-hint" className="muted small">
        Press Enter to add, use the x button to remove.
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
    </div>
  )
}
