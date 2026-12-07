// students.json is typed by a person, so check it before calculating. All problems are collected and reported together,
// instead of stopping at the first one, so you can fix the whole file in one go.

function validateStudents(data) {
  const problems = []
  if (!Array.isArray(data)) return ['The file must contain a JSON array of students: [ { "name": "...", "scores": [..] }, ... ]']
  if (data.length === 0) return ['The file has no students.']

  data.forEach((student, i) => {
    const where = `Student #${i + 1}`
    if (student === null || typeof student !== 'object') {
      problems.push(`${where}: must be an object like { "name": "...", "scores": [..] }.`)
      return
    }
    if (typeof student.name !== 'string' || student.name.trim() === '') problems.push(`${where}: "name" must be a non-empty text.`)
    if (!Array.isArray(student.scores) || student.scores.length === 0) {
      problems.push(`${where}${student.name ? ` (${student.name})` : ''}: "scores" must be a list with at least one number.`)
      return
    }
    student.scores.forEach((score, j) => {
      if (typeof score !== 'number' || !Number.isFinite(score) || score < 0 || score > 100) {
        problems.push(`${where}${student.name ? ` (${student.name})` : ''}: score #${j + 1} is ${JSON.stringify(score)}, but scores must be numbers from 0 to 100.`)
      }
    })
  })
  return problems
}

module.exports = { validateStudents }
