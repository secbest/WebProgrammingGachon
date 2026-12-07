// Exercise 4: Why should node_modules be added to .gitignore?
//
// Answer: node_modules can contain hundreds of thousands of files and many megabytes of data. It is completely
// reproducible by running `npm install` from package.json. Committing it would make the repository huge, slow to clone,
// and potentially include platform-specific binary files that differ between operating systems.
//
// This script measures a real node_modules folder (from node-lab, which installed dotenv) and asks git whether it is ignored.

const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')

// Walk a folder and count the files and bytes in it.
function measure(dir) {
  let files = 0
  let bytes = 0
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      const inner = measure(full)
      files += inner.files
      bytes += inner.bytes
    } else if (entry.isFile()) {
      files++
      bytes += fs.statSync(full).size
    }
  }
  return { files, bytes }
}

function isIgnoredByGit(file, cwd) {
  try {
    execFileSync('git', ['check-ignore', '-q', file], { cwd, stdio: 'ignore' })
    return true // exit code 0: ignored
  } catch (err) {
    return err.status === 1 ? false : null // 1 = not ignored; anything else = git is not available here
  }
}

if (require.main === module) {
  const project = path.join(__dirname, '..', 'node-lab')
  const modules = path.join(project, 'node_modules')
  console.log('Exercise 4: why is node_modules in .gitignore?\n')

  if (!fs.existsSync(modules)) {
    console.log('node-lab/node_modules does not exist yet. Run `npm install` inside ../node-lab first (that is the point!).')
    process.exit(0)
  }

  const nm = measure(modules)
  const whole = measure(project) // the whole folder, node_modules included
  const own = whole.files - nm.files
  const ownBytes = whole.bytes - nm.bytes
  console.log(`package.json + my own code in node-lab:  ${own} files, ${(ownBytes / 1024).toFixed(1)} KB`)
  console.log(`node_modules (just ONE dependency, dotenv): ${nm.files} files, ${(nm.bytes / 1024).toFixed(1)} KB`)
  console.log('A real React project has tens of thousands of files here.\n')

  const ignored = isIgnoredByGit('node_modules', project)
  console.log(`Does git ignore node-lab/node_modules?  ${ignored === null ? 'git not available' : ignored ? 'YES (listed in .gitignore)' : 'NO: add "node_modules/" to .gitignore'}`)
  console.log('\nTeammates recreate it with:  npm install   (it reads package.json and package-lock.json)')
}

module.exports = { measure, isIgnoredByGit }
