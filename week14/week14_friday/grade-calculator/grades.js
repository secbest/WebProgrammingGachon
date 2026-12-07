#!/usr/bin/env node
// Student Grade Calculator CLI (Week 14 Friday practice challenge)
//
// Challenge:  1. read students.json   2. average each student   3. assign a grade   4. write grades.json   5. print a table
// Run with:   node grades.js                 (the five steps above, with the default files)
// Extras:     node grades.js other.json --out report.json --sort average --no-color      (see --help)

const fs = require('fs')
const path = require('path')
const { GRADES, gradeStudent, sortResults, summarize } = require('./lib/grades')
const { validateStudents } = require('./lib/validate')
const { padEnd, renderTable } = require('./lib/table')

const HELP = `Student Grade Calculator

Usage:  node grades.js [students.json] [options]

Options:
  --out <file>      where to write the results (default: grades.json)
  --sort <by>       input (default) | name | average   (average = ranking, highest first)
  --no-color        plain text (colours are also off when the output is not a terminal, or NO_COLOR is set)
  -h, --help        show this help

Input format:  [ { "name": "김민준", "scores": [85, 92, 78] }, ... ]    (scores are numbers from 0 to 100)`

function parseArgs(argv) {
  const options = { input: 'students.json', out: 'grades.json', sort: 'input', color: process.stdout.isTTY && !process.env.NO_COLOR, help: false }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '-h' || arg === '--help') options.help = true
    else if (arg === '--no-color') options.color = false
    else if (arg === '--out' || arg === '--sort') {
      const value = argv[++i]
      if (value === undefined || value.startsWith('--')) throw new Error(`${arg} needs a value. See --help.`)
      options[arg.slice(2)] = value
    } else if (arg.startsWith('-')) throw new Error(`Unknown option "${arg}". See --help.`)
    else options.input = arg
  }
  return options
}

// Step 1: read the JSON file. Anything that can go wrong gets a message a person can act on.
function readStudents(file) {
  let text
  try {
    text = fs.readFileSync(file, 'utf8')
  } catch (err) {
    if (err.code === 'ENOENT') throw new Error(`Cannot find "${file}". Create it first, for example:\n  [ { "name": "김민준", "scores": [85, 92, 78] } ]`)
    throw new Error(`Cannot read "${file}": ${err.message}`)
  }
  try {
    return JSON.parse(text.replace(/^﻿/, '')) // tolerate a byte-order mark added by some Windows editors
  } catch (err) {
    throw new Error(`"${file}" is not valid JSON: ${err.message}`)
  }
}

function printReport(results, summary, color) {
  const columns = [
    { title: '#', align: 'right', cell: (r) => ({ text: String(r.rank) }) },
    { title: 'Name', align: 'left', cell: (r) => ({ text: r.name }) },
    { title: 'Scores', align: 'left', cell: (r) => ({ text: r.scores.join(', ') }) },
    { title: 'Average', align: 'right', cell: (r) => ({ text: r.average.toFixed(2) }) },
    { title: 'Grade', align: 'left', cell: (r) => ({ text: r.grade, grade: r.grade }) },
  ]
  console.log('\n' + renderTable(results.map((r, i) => ({ ...r, rank: i + 1 })), columns, { color }))

  console.log(`\nClass average: ${summary.classAverage.toFixed(2)}   |   Highest: ${summary.highest.name} (${summary.highest.average.toFixed(2)})   |   Lowest: ${summary.lowest.name} (${summary.lowest.average.toFixed(2)})   |   Passing: ${summary.passing}/${summary.students}`)
  console.log('\nGrade distribution')
  for (const g of GRADES) console.log(`  ${padEnd(g, 2)} ${'#'.repeat(summary.distribution[g]).padEnd(summary.students)} ${summary.distribution[g]}`)
}

function main() {
  let options
  try {
    options = parseArgs(process.argv.slice(2))
    if (options.help) return console.log(HELP)

    const data = readStudents(options.input)
    const problems = validateStudents(data)
    if (problems.length) throw new Error(`Please fix ${options.input}:\n  - ${problems.join('\n  - ')}`)

    const results = sortResults(data.map(gradeStudent), options.sort) // steps 2 and 3
    const summary = summarize(results)

    fs.mkdirSync(path.dirname(path.resolve(options.out)), { recursive: true })
    fs.writeFileSync(options.out, JSON.stringify({ source: path.basename(options.input), summary, students: results }, null, 2) + '\n') // step 4

    printReport(results, summary, options.color) // step 5
    console.log(`\nResults written to ${options.out}`)
  } catch (err) {
    console.error(`Error: ${err.message}`)
    process.exitCode = 1
  }
}

main()
