import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { allTech, profile, projects } from '../data.js'

export default function Home() {
  usePageTitle('')
  // The three stat callouts are computed from the data so they can never go out of date.
  const stats = [
    { value: projects.length, label: 'Projects' },
    { value: allTech.length, label: 'Technologies' },
    { value: `${new Date().getFullYear() - profile.codingSince}+`, label: 'Years coding' },
  ]

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="avatar" aria-hidden="true">
          {profile.initials}
        </div>
        <div>
          <p className="meta">{profile.location}</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="lead">{profile.bio[0]}</p>
          <p className="actions">
            <Link className="btn" to="/projects">
              View projects
            </Link>
            <Link className="btn ghost" to="/about">
              About me
            </Link>
          </p>
        </div>
      </section>

      <dl className="stats" aria-label="At a glance">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <h2>Latest work</h2>
      <ul className="grid">
        {projects.slice(-3).map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </ul>
    </>
  )
}
