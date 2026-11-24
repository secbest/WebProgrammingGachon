import { useEffect, useState } from 'react'

// Exercise 1: sync document.title with the input; the cleanup reverts it to "WebPro" (on every change and on unmount).
export default function TitleEditor() {
  const [text, setText] = useState('')

  useEffect(() => {
    document.title = text || 'WebPro'
    return () => {
      document.title = 'WebPro'
    } // cleanup on unmount
  }, [text])

  return (
    <div>
      <label className="sr-only" htmlFor="title-input">
        Tab title
      </label>
      <input id="title-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type to change tab title…" />
    </div>
  )
}
