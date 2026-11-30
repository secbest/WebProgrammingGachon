import { useSaved } from '../SavedContext.jsx'

export default function SaveButton({ course, className = 'btn ghost' }) {
  const { isSaved, toggle } = useSaved()
  const saved = isSaved(course.id)

  return (
    <button type="button" className={className} aria-pressed={saved} onClick={() => toggle(course.id)}>
      {saved ? '✓ In my list' : '+ Add to my list'}
      <span className="sr-only"> {course.title}</span>
    </button>
  )
}
