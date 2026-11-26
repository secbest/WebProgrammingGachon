import { BIO_MAX, initials } from '../validate.js'

// The "Profile Preview" card shown after a successful submit.
export default function ProfilePreview({ profile }) {
  return (
    <section className="preview" aria-labelledby="preview-title">
      <h2 id="preview-title" className="eyebrow">
        Profile preview
      </h2>
      <div className="preview-card">
        {profile.photo ? (
          <img className="avatar" src={profile.photo} alt={`Photo of ${profile.name}`} />
        ) : (
          <div className="avatar" aria-hidden="true">
            {initials(profile.name)}
          </div>
        )}
        <div>
          <p className="preview-name">{profile.name}</p>
          <p className="muted">
            ID {profile.studentId} · Year {profile.year}
          </p>
          <p className="preview-major">{profile.major}</p>
          <p className="muted">
            bio: {profile.bio.length} / {BIO_MAX}
          </p>
        </div>
      </div>
      <p className="preview-bio">{profile.bio}</p>
      {profile.skills.length > 0 && (
        <ul className="tags" aria-label="Skills">
          {profile.skills.map((skill) => (
            <li key={skill} className="tag static">
              [{skill}]
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
