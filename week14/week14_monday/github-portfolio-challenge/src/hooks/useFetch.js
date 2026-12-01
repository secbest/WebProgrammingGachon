import { useCallback, useEffect, useState } from 'react'

// Reusable data-fetching hook (Week 14): useFetch(url) -> { data, loading, error, refetch }
//
// Beyond the three-state pattern from the lecture it also:
//  - aborts the previous request when the url changes or the component unmounts (no race conditions)
//  - turns HTTP errors into readable messages, including GitHub's rate limit ("try again at 14:05")
//  - caches successful responses for 10 minutes (memory + sessionStorage). The unauthenticated GitHub API only
//    allows 60 requests per hour, so revisiting a page must not cost another request
//  - skips the request while `url` is falsy, so a second request can wait for the first one
//  - exposes refetch() for a "Try again" button that bypasses the cache

const TTL = 10 * 60 * 1000
const KEY_PREFIX = 'useFetch:'
const memory = new Map()

function readCache(url) {
  const hit = memory.get(url)
  if (hit && Date.now() - hit.time < TTL) return hit.data
  try {
    const stored = JSON.parse(sessionStorage.getItem(KEY_PREFIX + url))
    if (stored && Date.now() - stored.time < TTL) {
      memory.set(url, stored)
      return stored.data
    }
  } catch {
    /* sessionStorage blocked or corrupt: just fetch again */
  }
  return undefined
}

function writeCache(url, data) {
  const entry = { time: Date.now(), data }
  memory.set(url, entry)
  try {
    sessionStorage.setItem(KEY_PREFIX + url, JSON.stringify(entry))
  } catch {
    /* quota or blocked: memory cache still works */
  }
}

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

// One place that checks res.ok and turns every failure into an ApiError (the lecture's "wrapper" idea).
async function request(url, signal) {
  let res
  try {
    res = await fetch(url, { signal, headers: { Accept: 'application/vnd.github+json' } })
  } catch (err) {
    if (err.name === 'AbortError') throw err
    throw new ApiError('Network error: could not reach the API. Check your internet connection.')
  }

  if (!res.ok) {
    const rateLimited = (res.status === 403 || res.status === 429) && res.headers.get('x-ratelimit-remaining') === '0'
    if (rateLimited) {
      const reset = Number(res.headers.get('x-ratelimit-reset'))
      const when = reset ? new Date(reset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'later'
      throw new ApiError(`GitHub's rate limit was reached (60 requests per hour without a token). Try again at ${when}.`, res.status)
    }
    if (res.status === 404) throw new ApiError('Not found (404).', 404)
    throw new ApiError(`${res.status}: ${res.statusText || 'The request failed'}`, res.status)
  }

  if (res.status === 204) return null // empty body: res.json() would throw
  return res.json()
}

export function useFetch(url) {
  const [attempt, setAttempt] = useState(0) // bumped by refetch(); attempt > 0 skips the cache
  const [state, setState] = useState(() => {
    const cached = url ? readCache(url) : undefined
    return cached !== undefined ? { data: cached, loading: false, error: null } : { data: null, loading: Boolean(url), error: null }
  })

  useEffect(() => {
    if (!url) {
      setState({ data: null, loading: false, error: null })
      return undefined
    }
    const cached = attempt === 0 ? readCache(url) : undefined
    if (cached !== undefined) {
      setState({ data: cached, loading: false, error: null })
      return undefined
    }

    const controller = new AbortController()
    setState({ data: null, loading: true, error: null }) // reset first, otherwise an old error or old data would linger
    request(url, controller.signal)
      .then((data) => {
        writeCache(url, data)
        setState({ data, loading: false, error: null })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState({ data: null, loading: false, error })
      })

    return () => controller.abort() // cleanup: cancel the stale request
  }, [url, attempt])

  const refetch = useCallback(() => setAttempt((n) => n + 1), [])
  return { ...state, refetch }
}
