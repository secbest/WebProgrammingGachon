import { usePageTitle } from '../usePageTitle.js'
import { education, profile, skills } from '../data.js'

export default function About() {
  usePageTitle('About')

  return (
    <>
      <h1>About</h1>
      <div className="about">
        <div className="avatar big" aria-hidden="true">
          {profile.initials}
        </div>
        <div>
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>

      <h2>Education</h2>
      <ol className="timeline">
        {education.map((e) => (
          <li key={e.school}>
            <strong>{e.school}</strong>
            <span className="meta"> · {e.period}</span>
            <br />
            {e.programme}
          </li>
        ))}
      </ol>

      <h2>Skills</h2>
      <ul className="tags big-tags" aria-label="Skills">
        {skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </>
  )
}
