// As in the brief: ?per_page=10&sort=updated
export const PER_PAGE = 10

export const reposUrl = (username, page = 1) =>
  `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=${PER_PAGE}&sort=updated&page=${page}`

const units = [
  ['year', 365 * 24 * 3600],
  ['month', 30 * 24 * 3600],
  ['week', 7 * 24 * 3600],
  ['day', 24 * 3600],
  ['hour', 3600],
  ['minute', 60],
]
const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

// "Last updated" as a friendly phrase; the exact date stays available in the tooltip.
export function timeAgo(iso) {
  const seconds = Math.round((new Date(iso).getTime() - Date.now()) / 1000)
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit)
  }
  return 'just now'
}

export const fullDate = (iso) => new Date(iso).toLocaleString()

// GitHub usernames: 1-39 characters, letters, digits and single hyphens, no leading or trailing hyphen.
export const isValidUsername = (name) => /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(name)
