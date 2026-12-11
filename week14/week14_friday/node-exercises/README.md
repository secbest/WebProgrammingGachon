# Node.js Practice Exercises 1-4 (Week 14 Friday)

The four study-guide questions are written-answer questions. Exercises 2, 3 and 4 also come with code, so I made all four
**runnable**: each answer is proved with real output.

**Live page:** https://secbest.github.io/WebProgrammingGachon/week14/week14_friday/node-exercises/demo/index.html (the answers, the real output of each script, and an interactive `exports` demo; rebuild it with `npm run build:demo`).

```
npm run ex1      npm run ex2      npm run ex3      npm run ex4      npm run all      npm test
```

(Exercise 4 measures `../node-lab/node_modules`, so run `npm install` inside `node-lab` first.)

## Exercise 1: What is the main difference between `readFileSync` and `readFile`?

`readFileSync` is **synchronous**: it blocks the Node.js process until the file is completely read, and all other code waits.
`readFile` (or `fs/promises` `readFile` with `await`) is **asynchronous**: it starts the read and immediately returns control to
the event loop, so Node can handle other work while waiting. Use async methods in servers to avoid blocking.

`ex1-readfile.js` proves it with a 60 MB file and a "heartbeat" timer that should tick every millisecond:

```
readFileSync     took   33 ms, the heartbeat ticked 1 time(s)   <- frozen
await readFile   took   37 ms, the heartbeat ticked 37 time(s)  <- kept running
```

## Exercise 2: `module.exports` vs `exports` in CommonJS

`exports` is a reference to `module.exports`. You can add properties to it (`exports.add = (a, b) => a + b` works fine). But if
you reassign `exports` directly (`exports = function () {}`) you break the reference and nothing is exported. When exporting a
single value, always use `module.exports = ...` directly.

`ex2-exports.js` loads three small modules (`ex2-exports/`) and prints what `require()` really returns:

```
1) exports.add = ...                    require() gave: { add: [Function], multiply: [Function] }   <- works
2) exports = function () {}             require() gave: {}                                          <- nothing exported
3) module.exports = function () {}      require() gave: [Function: add]                             <- works
```

## Exercise 3: a script that prints the names and sizes of the files in the current directory

`ex3-list-files.js` is the study-guide answer (`fs/promises`, `readdir`, `stat`, skip folders) plus extras: pick another
folder (`node ex3-list-files.js ../node-lab/src`), human-readable sizes, aligned columns, sorted by size, a total, and a clear
message if the folder does not exist.

```
Files in ...\node-exercises

ex1-readfile.js        2717 bytes  (2.7 KB)
ex4-gitignore.js       2667 bytes  (2.6 KB)
...
6 file(s), 9.5 KB in total
```

## Exercise 4: Why should `node_modules` be added to `.gitignore`?

`node_modules` can contain hundreds of thousands of files and many megabytes. It is completely reproducible by running
`npm install` from `package.json`. Committing it would make the repository huge, slow to clone, and could include
platform-specific binary files that differ between operating systems.

`ex4-gitignore.js` measures the real `node-lab/node_modules` and asks git whether it is ignored:

```
node_modules (just ONE dependency, dotenv): 12 files, 52.1 KB
Does git ignore node-lab/node_modules?  YES (listed in .gitignore)
```

## Tests

`npm test` runs the built-in Node test runner on `listFiles`, `formatSize`, `measure` and the three `exports` modules (4 tests).
