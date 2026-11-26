import { useState } from 'react'

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python']
const LIMIT = 3

// Exercise 3: six checkboxes, a live counter and a warning when more than 3 are selected.
export default function SkillPicker() {
  const [selected, setSelected] = useState([])

  function toggle(skill, checked) {
    setSelected((prev) => (checked ? [...prev, skill] : prev.filter((s) => s !== skill)))
  }

  return (
    <fieldset className="skills">
      <legend className="sr-only">Programming skills</legend>
      <p>
        Selected: {selected.length} / {LIMIT}
      </p>
      {selected.length > LIMIT && (
        <p className="error" role="alert">
          Please select at most {LIMIT} skills.
        </p>
      )}
      {SKILLS.map((skill) => (
        <label key={skill} className="check">
          <input type="checkbox" checked={selected.includes(skill)} onChange={(e) => toggle(skill, e.target.checked)} />
          {skill}
        </label>
      ))}
    </fieldset>
  )
}
