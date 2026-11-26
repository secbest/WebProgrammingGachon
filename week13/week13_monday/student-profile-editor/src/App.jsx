import { useState } from 'react'
import ProfileForm from './components/ProfileForm.jsx'
import ProfilePreview from './components/ProfilePreview.jsx'

export default function App() {
  const [profile, setProfile] = useState(null) // set on a valid submit, shown as the Profile Preview card

  return (
    <main className="page wide">
      <h1>Student Profile Editor</h1>
      <p className="muted">Week 13 (Monday) React Forms homework, K0126002 Web Programming.</p>
      <div className="editor">
        <section className="card" aria-labelledby="form-title">
          <h2 id="form-title">Edit profile</h2>
          <ProfileForm onSubmit={setProfile} />
        </section>
        <div role="status" aria-live="polite">
          {profile ? (
            <ProfilePreview profile={profile} />
          ) : (
            <p className="muted">Fill in the form and save to see your profile preview.</p>
          )}
        </div>
      </div>
    </main>
  )
}
