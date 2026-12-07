// Exercise 2: What is the difference between module.exports and exports in CommonJS?
//
// Answer: `exports` is just a reference to `module.exports` (they start out pointing at the same object). You can add
// properties to `exports` (exports.add = (a, b) => a + b) and it works. But if you reassign `exports` directly
// (exports = function () {}) you break the reference and nothing gets exported, because require() returns
// module.exports. When exporting a single value, always use module.exports = ... directly.

const good = require('./ex2-exports/math-good')
const broken = require('./ex2-exports/math-broken')
const single = require('./ex2-exports/math-single')

console.log('Exercise 2: module.exports vs exports\n')

console.log('1) exports.add = ...            (adding properties to exports)')
console.log('   require() gave:', good)
console.log('   good.add(2, 3) =', good.add(2, 3), '   <- works\n')

console.log('2) exports = function () {}     (reassigning exports)')
console.log('   require() gave:', broken)
console.log('   typeof broken =', typeof broken, '   <- an empty object: nothing was exported\n')

console.log('3) module.exports = function () {}   (the right way to export one value)')
console.log('   require() gave:', single)
console.log('   single(2, 3) =', single(2, 3), '   <- works')

// A quick way to remember it: this is what Node does for every file.
//    var module = { exports: {} }
//    var exports = module.exports        <- same object, two names
//    ...your code runs...
//    return module.exports               <- only THIS is handed to require()
console.log('\nWhy: Node runs every file with  exports = module.exports  and finally returns module.exports.')
