// BROKEN: this reassigns the local variable `exports` to a new function. That breaks the link to `module.exports`
// (which is what require() actually returns), so the importing file receives an empty object, {}.
exports = function add(a, b) {
  return a + b
}
