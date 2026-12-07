// The calculation part of the challenge. These are plain functions (no file or console access), so they are easy to test.

// Challenge step 3: A (90+), B (80+), C (70+), D (60+), F (below 60). Listed from the highest limit down.
const GRADE_LIMITS = [
  ['A', 90],
  ['B', 80],
  ['C', 70],
  ['D', 60],
]
const GRADES = ['A', 'B', 'C', 'D', 'F']

const round2 = (n) => Math.round(n * 100) / 100

// Challenge step 2: the average of one student's scores, rounded to 2 decimals.
function average(scores) {
  return round2(scores.reduce((sum, s) => sum + s, 0) / scores.length)
}

// The grade is worked out from the ROUNDED average, so the number you see in the table is exactly the number that was graded
// (no "89.996 is shown as 90.00 but graded B" surprises).
function letterGrade(avg) {
  for (const [letter, limit] of GRADE_LIMITS) if (avg >= limit) return letter
  return 'F'
}

function gradeStudent({ name, scores }) {
  const avg = average(scores)
  return { name, scores, average: avg, grade: letterGrade(avg) }
}

// Extra: class-level numbers for the summary under the table.
function summarize(results) {
  const distribution = Object.fromEntries(GRADES.map((g) => [g, 0]))
  results.forEach((r) => distribution[r.grade]++)
  const averages = results.map((r) => r.average)
  const best = results.reduce((a, b) => (b.average > a.average ? b : a))
  const worst = results.reduce((a, b) => (b.average < a.average ? b : a))
  return {
    students: results.length,
    classAverage: round2(averages.reduce((a, b) => a + b, 0) / averages.length),
    highest: { name: best.name, average: best.average },
    lowest: { name: worst.name, average: worst.average },
    passing: results.filter((r) => r.grade !== 'F').length,
    distribution,
  }
}

const SORTERS = {
  input: null, // keep the order of the file
  name: (a, b) => a.name.localeCompare(b.name, 'ko'),
  average: (a, b) => b.average - a.average || a.name.localeCompare(b.name, 'ko'), // highest first
}

function sortResults(results, by = 'input') {
  if (!(by in SORTERS)) throw new Error(`Unknown sort "${by}". Use input, name or average.`)
  return SORTERS[by] ? [...results].sort(SORTERS[by]) : [...results]
}

module.exports = { GRADES, average, letterGrade, gradeStudent, summarize, sortResults }
