import { createContext, useContext, useEffect, useState } from 'react'

const KEY = 'course-catalog-saved'
const SavedContext = createContext(null)

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(parsed) ? parsed.filter((id) => Number.isInteger(id)) : []
  } catch {
    return []
  }
}

// "My list": the saved course ids live here (above the router outlet), so every page and the nav badge share them,
// and they are kept in localStorage so a refresh does not lose them.
export function SavedProvider({ children }) {
  const [savedIds, setSavedIds] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(savedIds))
    } catch {
      /* storage blocked: the list just will not survive a refresh */
    }
  }, [savedIds])

  const isSaved = (id) => savedIds.includes(id)
  const toggle = (id) => setSavedIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  const clear = () => setSavedIds([])

  return <SavedContext.Provider value={{ savedIds, isSaved, toggle, clear }}>{children}</SavedContext.Provider>
}

export function useSaved() {
  const ctx = useContext(SavedContext)
  if (!ctx) throw new Error('useSaved must be used inside <SavedProvider>')
  return ctx
}
