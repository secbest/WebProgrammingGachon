// Small shared pieces: loading spinner, error box with retry, and the language bar.
import { languageColor } from '../github.js'

export function Spinner({ label = 'Loading…' }) {
  return (
    <p className="spinner-row" role="status">
      <span className="spinner" aria-hidden="true" />
      {label}
    </p>
  )
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <p className="error">{message}</p>
      {onRetry && (
        <button type="button" className="btn ghost" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}

// A stacked bar + legend. `entries` is [[language, amount], ...]; amounts can be repo counts or bytes of code.
export function LanguageBar({ entries, unit }) {
  const total = entries.reduce((sum, [, n]) => sum + n, 0)
  if (total === 0) return null

  return (
    <figure className="langbar">
      <div className="langbar-track" role="img" aria-label={`Language mix: ${entries.map(([l, n]) => `${l} ${Math.round((n / total) * 100)}%`).join(', ')}`}>
        {entries.map(([lang, n]) => (
          <span key={lang} style={{ width: `${(n / total) * 100}%`, background: languageColor(lang) }} />
        ))}
      </div>
      <figcaption>
        <ul className="legend">
          {entries.map(([lang, n]) => (
            <li key={lang}>
              <span className="dot" style={{ background: languageColor(lang) }} aria-hidden="true" />
              {lang} <span className="muted">{Math.round((n / total) * 100)}%{unit ? ` · ${n} ${unit}` : ''}</span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}
