import { useEffect, useState } from 'react'

const USER_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Exercise 2: fetch a user from the API, show "Loading..." while fetching and handle errors.
// The rendered user can be changed: picking another id re-runs the effect and renders that user.
export default function UserProfile() {
  const [userId, setUserId] = useState(1)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUser() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, { signal: controller.signal })
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setUser(data)
      } catch (err) {
        if (err.name === 'AbortError') return
        setUser(null)
        setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    fetchUser()

    return () => controller.abort() // cancel the request if another user is picked first
  }, [userId]) // re-run whenever the selected user changes

  return (
    <div>
      <div className="field">
        <label htmlFor="user-id">Choose a user</label>
        <select id="user-id" value={userId} onChange={(e) => setUserId(Number(e.target.value))}>
          {USER_IDS.map((id) => (
            <option key={id} value={id}>
              User {id}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="muted">Loading…</p>}
      {!loading && error && <p className="error">Error: {error}</p>}
      {!loading && !error && user && (
        <div aria-live="polite">
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p className="muted">
            @{user.username} · {user.company.name} · {user.address.city}
          </p>
        </div>
      )}
    </div>
  )
}
