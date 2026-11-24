import { useEffect, useState } from 'react'

// Exercise 2: fetch a user once on mount, show "Loading..." while fetching and handle errors.
export default function UserProfile() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/1')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setUser(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, []) // empty array: run once on mount

  if (loading) return <p className="muted">Loading…</p>
  if (error) return <p className="error">Error: {error}</p>

  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  )
}
