// Challenge step 5: print a formatted table to the console.
//
// The names are Korean, and Korean (like Chinese and Japanese) characters take TWO columns in a terminal while English
// letters take one. Using name.length would push the columns out of line, so every cell is padded by its DISPLAY width.

// Is this character shown double-width? (Hangul, CJK ideographs, kana, full-width forms, most emoji)
function isWide(cp) {
  return (
    (cp >= 0x1100 && cp <= 0x115f) || // Hangul Jamo
    (cp >= 0x2e80 && cp <= 0xa4cf) || // CJK radicals, kana, CJK ideographs ...
    (cp >= 0xac00 && cp <= 0xd7a3) || // Hangul syllables (김민준)
    (cp >= 0xf900 && cp <= 0xfaff) || // CJK compatibility ideographs
    (cp >= 0xfe30 && cp <= 0xfe6f) ||
    (cp >= 0xff00 && cp <= 0xff60) || // full-width forms
    (cp >= 0xffe0 && cp <= 0xffe6) ||
    (cp >= 0x1f300 && cp <= 0x1f64f) || // emoji
    (cp >= 0x1f900 && cp <= 0x1f9ff) ||
    (cp >= 0x20000 && cp <= 0x3fffd)
  )
}

function displayWidth(text) {
  let width = 0
  for (const ch of String(text)) {
    const cp = ch.codePointAt(0)
    if (cp >= 0x300 && cp <= 0x36f) continue // combining marks take no space
    width += isWide(cp) ? 2 : 1
  }
  return width
}

const padEnd = (text, width) => text + ' '.repeat(Math.max(0, width - displayWidth(text)))
const padStart = (text, width) => ' '.repeat(Math.max(0, width - displayWidth(text))) + text

// ANSI colours, only used when asked for (see grades.js: a real terminal, no --no-color, no NO_COLOR variable).
const COLORS = { A: '\x1b[32m', B: '\x1b[36m', C: '\x1b[33m', D: '\x1b[35m', F: '\x1b[31m' }
const RESET = '\x1b[0m'
const paint = (grade, text, color) => (color ? `${COLORS[grade]}${text}${RESET}` : text)

// `columns`: [{ title, align: 'left' | 'right', cell(row) -> { text, grade? } }]
function renderTable(rows, columns, { color = false } = {}) {
  const cells = rows.map((row) => columns.map((c) => c.cell(row)))
  const widths = columns.map((c, i) => Math.max(displayWidth(c.title), ...cells.map((r) => displayWidth(r[i].text))))
  const line = '+' + widths.map((w) => '-'.repeat(w + 2)).join('+') + '+'
  const format = (text, i, grade) => {
    const padded = columns[i].align === 'right' ? padStart(text, widths[i]) : padEnd(text, widths[i])
    return grade ? paint(grade, padded, color) : padded
  }
  const out = [line, '| ' + columns.map((c, i) => padEnd(c.title, widths[i])).join(' | ') + ' |', line]
  cells.forEach((r) => out.push('| ' + r.map((cell, i) => format(cell.text, i, cell.grade)).join(' | ') + ' |'))
  out.push(line)
  return out.join('\n')
}

module.exports = { displayWidth, padEnd, padStart, renderTable }
