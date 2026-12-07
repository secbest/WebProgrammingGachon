const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('fs')
const os = require('os')
const path = require('path')
const { listFiles, formatSize } = require('../ex3-list-files')
const { measure } = require('../ex4-gitignore')

test('exercise 2: adding to exports works, reassigning exports exports nothing, module.exports = fn works', () => {
  const good = require('../ex2-exports/math-good')
  const broken = require('../ex2-exports/math-broken')
  const single = require('../ex2-exports/math-single')
  assert.equal(good.add(2, 3), 5)
  assert.equal(good.multiply(2, 3), 6)
  assert.deepEqual(broken, {}) // nothing was exported
  assert.equal(typeof single, 'function')
  assert.equal(single(2, 3), 5)
})

test('exercise 3: listFiles returns names and sizes of files only (not folders)', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ex3-'))
  fs.writeFileSync(path.join(dir, 'a.txt'), 'hello') // 5 bytes
  fs.writeFileSync(path.join(dir, 'b.txt'), '') // 0 bytes
  fs.mkdirSync(path.join(dir, 'sub'))
  const files = (await listFiles(dir)).sort((x, y) => x.name.localeCompare(y.name))
  assert.deepEqual(files, [
    { name: 'a.txt', size: 5 },
    { name: 'b.txt', size: 0 },
  ])
  fs.rmSync(dir, { recursive: true })
})

test('exercise 3: formatSize', () => {
  assert.equal(formatSize(10), '10 B')
  assert.equal(formatSize(2048), '2.0 KB')
  assert.equal(formatSize(5 * 1024 * 1024), '5.0 MB')
})

test('exercise 4: measure counts files and bytes recursively', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ex4-'))
  fs.mkdirSync(path.join(dir, 'deep'))
  fs.writeFileSync(path.join(dir, 'one.txt'), '1234')
  fs.writeFileSync(path.join(dir, 'deep', 'two.txt'), '123456')
  assert.deepEqual(measure(dir), { files: 2, bytes: 10 })
  fs.rmSync(dir, { recursive: true })
})
