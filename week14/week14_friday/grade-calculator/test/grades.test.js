const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('fs')
const os = require('os')
const path = require('path')
const { spawnSync } = require('child_process')
const { average, letterGrade, gradeStudent, summarize, sortResults } = require('../lib/grades')
const { validateStudents } = require('../lib/validate')
const { displayWidth, renderTable } = require('../lib/table')

const CLI = path.join(__dirname, '..', 'grades.js')
const run = (args, cwd) => spawnSync(process.execPath, [CLI, ...args], { cwd, encoding: 'utf8' })
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'grades-'))

test('average is rounded to 2 decimals', () => {
  assert.equal(average([85, 92, 78]), 85)
  assert.equal(average([95, 88, 97]), 93.33)
  assert.equal(average([40, 55, 48]), 47.67)
})

test('letter grade boundaries: 90 A, 80 B, 70 C, 60 D, below 60 F', () => {
  const expected = { 100: 'A', 90: 'A', 89.99: 'B', 80: 'B', 79.99: 'C', 70: 'C', 69.99: 'D', 60: 'D', 59.99: 'F', 0: 'F' }
  for (const [avg, grade] of Object.entries(expected)) assert.equal(letterGrade(Number(avg)), grade, `${avg} -> ${grade}`)
})

test('the grade uses the rounded average, so the table never contradicts itself', () => {
  // raw average 89.9967 is shown as 90.00, so it must be graded A (never "90.00 and B")
  const edge = gradeStudent({ name: 'edge', scores: [89.99, 90, 90] })
  assert.equal(edge.average, 90)
  assert.equal(edge.grade, 'A')
  // exactly 89.99 is shown as 89.99, so it is a B
  const just = gradeStudent({ name: 'just below', scores: [89.99, 89.99, 89.99] })
  assert.equal(just.average, 89.99)
  assert.equal(just.grade, 'B')
})

test('summarize counts grades and finds the best and worst student', () => {
  const results = [
    { name: 'a', average: 95, grade: 'A' },
    { name: 'b', average: 55, grade: 'F' },
    { name: 'c', average: 75, grade: 'C' },
  ]
  const s = summarize(results)
  assert.equal(s.classAverage, 75)
  assert.equal(s.highest.name, 'a')
  assert.equal(s.lowest.name, 'b')
  assert.equal(s.passing, 2)
  assert.deepEqual(s.distribution, { A: 1, B: 0, C: 1, D: 0, F: 1 })
})

test('sortResults: input order, by name, by average (highest first), and unknown keys throw', () => {
  const r = [
    { name: 'b', average: 70 },
    { name: 'a', average: 90 },
  ]
  assert.deepEqual(sortResults(r).map((x) => x.name), ['b', 'a'])
  assert.deepEqual(sortResults(r, 'name').map((x) => x.name), ['a', 'b'])
  assert.deepEqual(sortResults(r, 'average').map((x) => x.name), ['a', 'b'])
  assert.throws(() => sortResults(r, 'age'), /Unknown sort/)
})

test('validateStudents collects every problem', () => {
  assert.deepEqual(validateStudents([{ name: 'ok', scores: [1, 2, 3] }]), [])
  assert.equal(validateStudents({}).length, 1)
  assert.equal(validateStudents([]).length, 1)
  const problems = validateStudents([{ name: '', scores: [101] }, { name: 'x', scores: [] }, { name: 'y', scores: ['90'] }])
  assert.equal(problems.length, 4)
  assert.ok(problems.some((p) => p.includes('"name"')))
  assert.ok(problems.some((p) => p.includes('101')))
})

test('displayWidth: Korean letters take two columns, English one', () => {
  assert.equal(displayWidth('Name'), 4)
  assert.equal(displayWidth('김민준'), 6)
  assert.equal(displayWidth('Kim 민준'), 8)
})

test('renderTable keeps every line the same display width, even with Korean names', () => {
  const rows = [{ name: '김민준' }, { name: 'Alexander' }, { name: '이서연' }]
  const table = renderTable(rows, [{ title: 'Name', align: 'left', cell: (r) => ({ text: r.name }) }])
  const widths = table.split('\n').map(displayWidth)
  assert.equal(new Set(widths).size, 1, `line widths differ: ${widths}`)
})

test('CLI: reads students.json, writes grades.json and prints the table', () => {
  const dir = tmp()
  fs.writeFileSync(path.join(dir, 'students.json'), JSON.stringify([{ name: '김민준', scores: [85, 92, 78] }, { name: '이서연', scores: [95, 88, 97] }]))
  const r = run(['--no-color'], dir)
  assert.equal(r.status, 0, r.stderr)
  assert.match(r.stdout, /김민준/)
  assert.match(r.stdout, /85\.00/)
  const out = JSON.parse(fs.readFileSync(path.join(dir, 'grades.json'), 'utf8'))
  assert.deepEqual(out.students.map((s) => s.grade), ['B', 'A'])
  assert.equal(out.summary.classAverage, 89.17)
  fs.rmSync(dir, { recursive: true })
})

test('CLI: --sort average and --out work', () => {
  const dir = tmp()
  fs.writeFileSync(path.join(dir, 'students.json'), JSON.stringify([{ name: 'low', scores: [50] }, { name: 'high', scores: [99] }]))
  const r = run(['--sort', 'average', '--out', 'report.json', '--no-color'], dir)
  assert.equal(r.status, 0, r.stderr)
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, 'report.json'), 'utf8')).students.map((s) => s.name), ['high', 'low'])
  fs.rmSync(dir, { recursive: true })
})

test('CLI: helpful errors and exit code 1 for a missing file, broken JSON, bad scores and bad options', () => {
  const dir = tmp()
  assert.match(run([], dir).stderr, /Cannot find "students\.json"/)

  fs.writeFileSync(path.join(dir, 'broken.json'), '[ { oops')
  assert.match(run(['broken.json'], dir).stderr, /not valid JSON/)

  fs.writeFileSync(path.join(dir, 'bad.json'), JSON.stringify([{ name: 'x', scores: [120] }]))
  const bad = run(['bad.json'], dir)
  assert.equal(bad.status, 1)
  assert.match(bad.stderr, /scores must be numbers from 0 to 100/)
  assert.equal(fs.existsSync(path.join(dir, 'grades.json')), false, 'nothing is written when the input is invalid')

  assert.match(run(['--colour'], dir).stderr, /Unknown option/)
  assert.match(run(['--sort'], dir).stderr, /needs a value/)
  fs.rmSync(dir, { recursive: true })
})

test('the browser demo bundle runs the same code as the CLI (same results for the same students)', () => {
  const vm = require('vm')
  const ctx = { window: {} }
  vm.createContext(ctx)
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'demo', 'grades-bundle.js'), 'utf8'), ctx)
  const browser = ctx.window.GradeLib

  const students = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'students.json'), 'utf8'))
  const viaCli = sortResults(students.map(gradeStudent), 'average')
  const viaBrowser = browser.sortResults(students.map(browser.gradeStudent), 'average')
  assert.deepEqual(JSON.parse(JSON.stringify(viaBrowser)), viaCli)
  assert.deepEqual(JSON.parse(JSON.stringify(browser.summarize(viaBrowser))), summarize(viaCli))
  assert.deepEqual(JSON.parse(JSON.stringify(browser.validateStudents([{ name: '', scores: [101] }]))), validateStudents([{ name: '', scores: [101] }]))
  assert.equal(browser.displayWidth('김민준'), displayWidth('김민준'))
})
