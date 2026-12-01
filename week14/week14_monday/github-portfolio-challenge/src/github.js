import { USERNAME } from './config.js'

const API = 'https://api.github.com'

// Slide 31: https://api.github.com/users/{USERNAME}/repos?sort=updated&per_page=...
// I ask for up to 100 at once (one request instead of ten) and page through them on the client with "Show more".
export const userUrl = () => `${API}/users/${USERNAME}`
export const reposUrl = () => `${API}/users/${USERNAME}/repos?sort=updated&per_page=100`
export const repoUrl = (name) => `${API}/repos/${USERNAME}/${encodeURIComponent(name)}`
export const commitsUrl = (name, count = 5) => `${repoUrl(name)}/commits?per_page=${count}`
export const languagesUrl = (name) => `${repoUrl(name)}/languages`

const units = [
  ['year', 365 * 24 * 3600],
  ['month', 30 * 24 * 3600],
  ['week', 7 * 24 * 3600],
  ['day', 24 * 3600],
  ['hour', 3600],
  ['minute', 60],
]
const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

export function timeAgo(iso) {
  const seconds = Math.round((new Date(iso).getTime() - Date.now()) / 1000)
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit)
  }
  return 'just now'
}

export const shortDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

// One colour per language so the same language looks the same everywhere (falls back to grey).
const COLORS = {
  JavaScript: '#f1c40f',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#7c3aed',
  Python: '#3572a5',
  Shell: '#4eaa25',
}
export const languageColor = (name) => COLORS[name] ?? '#8b949e'
