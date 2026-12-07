// Exercise 3: Write a Node.js script that reads all files in the current directory and prints their names and sizes.
//
// The answer from the study guide is `listFiles` below (fs/promises + readdir + stat, skipping folders).
// Extras: choose another folder (node ex3-list-files.js ../node-lab), human-readable sizes, aligned columns,
// sorted by size, a total, and a clear error if the folder does not exist.

const fs = require('fs/promises')
const path = require('path')

// The core of the answer: list the files in `dir` and return their names and sizes in bytes.
async function listFiles(dir = '.') {
  const names = await fs.readdir(dir)
  const files = []
  for (const name of names) {
    const stat = await fs.stat(path.join(dir, name))
    if (stat.isFile()) files.push({ name, size: stat.size }) // skip sub-folders
  }
  return files
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

async function main() {
  const dir = process.argv[2] ?? '.'
  let files
  try {
    files = await listFiles(dir)
  } catch (err) {
    if (err.code === 'ENOENT') console.error(`No such folder: ${dir}`)
    else if (err.code === 'ENOTDIR') console.error(`Not a folder: ${dir}`)
    else console.error(err.message)
    process.exitCode = 1
    return
  }

  console.log(`Files in ${path.resolve(dir)}\n`)
  if (files.length === 0) return console.log('(no files here)')

  files.sort((a, b) => b.size - a.size || a.name.localeCompare(b.name)) // biggest first
  const width = Math.max(...files.map((f) => f.name.length))
  for (const f of files) console.log(`${f.name.padEnd(width)}  ${String(f.size).padStart(8)} bytes  (${formatSize(f.size)})`)

  const total = files.reduce((sum, f) => sum + f.size, 0)
  console.log(`\n${files.length} file(s), ${formatSize(total)} in total`)
}

if (require.main === module) main() // run only when started directly, so the tests can require() this file
module.exports = { listFiles, formatSize }
