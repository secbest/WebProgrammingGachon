import { Link } from 'react-router-dom'
import SaveButton from './SaveButton.jsx'

// Required by the challenge: title + instructor + a link to the detail page. Credits and "save" are extras.
export default function CourseCard({ course }) {
  return (
    <li className="card">
      <p className="meta">
        {course.credits} credits · {course.level}
      </p>
      <h3>
        <Link to={`/courses/${course.id}`}>{course.title}</Link>
      </h3>
      <p>{course.instructor}</p>
      <p className="row">
        <Link to={`/courses/${course.id}`}>
          View details<span className="sr-only"> for {course.title}</span> →
        </Link>
        <SaveButton course={course} className="chip" />
      </p>
    </li>
  )
}
