import { useEffect } from 'react'

// A single-page app never loads a new HTML document, so each route sets its own tab title.
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Jasper Teo` : 'Jasper Teo | Portfolio'
  }, [title])
}
