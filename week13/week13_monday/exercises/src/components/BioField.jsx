import { useState } from 'react'

const MAX = 200

// Exercise 1: controlled textarea, live "X / 200" counter, disabled when the limit is reached.
export default function BioField() {
  const [bio, setBio] = useState('')
  const remaining = MAX - bio.length
  const full = bio.length >= MAX

  return (
    <div>
      <label htmlFor="bio" className="sr-only">
        Your bio
      </label>
      <textarea
        id="bio"
        value={bio}
        onChange={(e) => setBio(e.target.value.slice(0, MAX))}
        rows={4}
        placeholder="Your bio"
        disabled={full}
        aria-describedby="bio-count"
      />
      <p id="bio-count" className={remaining < 20 ? 'count low' : 'count'}>
        {bio.length} / {MAX}
        {full && ' (limit reached)'}
      </p>
      {full && (
        <button type="button" className="button ghost" onClick={() => setBio('')}>
          Clear bio
        </button>
      )}
    </div>
  )
}
