# Student Grade Calculator CLI (Practice Challenge, Week 14 Friday)

A Node.js script (`grades.js`) that:

1. reads `students.json` (5 students: `{ name, scores: [n1, n2, n3] }`)
2. calculates each student's average score
3. assigns a grade: A (90+), B (80+), C (70+), D (60+), F (below 60)
4. writes the results to `grades.json`
5. prints a formatted table to the console

```
node grades.js
```

**Live demo:** https://secbest.github.io/WebProgrammingGachon/week14/week14_friday/grade-calculator/demo/index.html is the same program in the browser: `build-demo.js` bundles the very same `lib/` files, so the page and the command line cannot disagree (a test checks it). Rebuild it with `npm run build:demo`.

## Real output

```
+---+--------+------------+---------+-------+
| # | Name   | Scores     | Average | Grade |
+---+--------+------------+---------+-------+
| 1 | 김민준 | 85, 92, 78 |   85.00 | B     |
| 2 | 이서연 | 95, 88, 97 |   93.33 | A     |
| 3 | 박지호 | 72, 68, 75 |   71.67 | C     |
| 4 | 최수아 | 65, 58, 63 |   62.00 | D     |
| 5 | 정우진 | 40, 55, 48 |   47.67 | F     |
+---+--------+------------+---------+-------+

Class average: 71.93   |   Highest: 이서연 (93.33)   |   Lowest: 정우진 (47.67)   |   Passing: 4/5

Grade distribution
  A  #     1
  B  #     1
  ...
Results written to grades.json
```

## What I added beyond the challenge

- **Korean-aware table:** Hangul characters take two columns in a terminal, so `name.length` would break the alignment. `lib/table.js` pads every cell by its *display width* (`displayWidth('김민준')` is 6)
- **Options:** `node grades.js other.json --out report.json --sort average --no-color`, and `--help`. `--sort average` is a ranking (highest first); `--sort name` sorts alphabetically in Korean order
- **Input checking:** a missing file, broken JSON, a missing name, an empty score list, or a score that is not a number from 0 to 100 each give a clear message (all problems are listed together) and exit code 1. Nothing is written when the input is invalid
- **Summary:** class average, highest and lowest student, passing count, and a grade distribution
- **Colours** (green A ... red F) only in a real terminal; off with `--no-color` or the `NO_COLOR` variable, so redirected output stays clean
- **Grade from the rounded average:** the average is rounded to 2 decimals first and the grade is worked out from that number, so the table can never show "90.00" next to a B
- **Code split into small modules:** `lib/grades.js` (calculation), `lib/validate.js`, `lib/table.js` (printing), `grades.js` (command line)
- **12 tests** with Node's built-in runner (`npm test`), including the CLI itself and the grade boundaries 89.99 / 90 / 79.99 / 80 ...

## Files

```
grades.js          the command-line program
students.json      input (5 students)
grades.json        output written by the program
lib/grades.js      average, grade, summary, sorting
lib/validate.js    checks students.json
lib/table.js       display-width-aware table
test/grades.test.js
```
