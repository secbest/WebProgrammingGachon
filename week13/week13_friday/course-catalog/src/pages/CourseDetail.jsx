import { Link, useNavigate, useParams } from 'react-router-dom'
import SaveButton from '../components/SaveButton.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { courses } from '../data.js'

export default function CourseDetail() {
  const { id } = useParams() // for /courses/2 this is "2": always a string, so compare with Number(id)
  const navigate = useNavigate()
  const index = courses.findIndex((c) => c.id === Number(id))
  const course = courses[index]
  usePageTitle(course ? course.title : 'Course not found')

  // Back = previous page; when this page was opened directly there is nothing to go back to, so use the list.
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/courses'))

  if (!course) {
    return (
      <>
        <h1>Course not found</h1>
        <p>There is no course with id "{id}".</p>
        <p>
          <Link to="/courses">Back to all courses</Link>
        </p>
      </>
    )
  }

  const previous = courses[index - 1]
  const next = courses[index + 1]

  return (
    <article>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/courses">Courses</Link> / <span aria-current="page">{course.title}</span>
      </nav>
      <h1>{course.title}</h1>
      <dl className="facts">
        <div>
          <dt>Instructor</dt>
          <dd>{course.instructor}</dd>
        </div>
        <div>
          <dt>Credits</dt>
          <dd>{course.credits}</dd>
        </div>
        <div>
          <dt>Level</dt>
          <dd>{course.level}</dd>
        </div>
      </dl>
      <p className="lead">{course.description}</p>

      <h2>Topics</h2>
      <ul className="tags big-tags" aria-label="Topics">
        {course.topics.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <p className="actions">
        <button type="button" className="btn ghost" onClick={goBack}>
          ← Back
        </button>
        <SaveButton course={course} className="btn" />
      </p>

      <nav className="pager" aria-label="More courses">
        {previous ? <Link to={`/courses/${previous.id}`}>← {previous.title}</Link> : <span />}
        {next ? <Link to={`/courses/${next.id}`}>{next.title} →</Link> : <span />}
      </nav>
    </article>
  )
}
