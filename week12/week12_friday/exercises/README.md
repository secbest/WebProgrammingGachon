# Week 12 Friday: React Effects Practice Exercises

1. Page title sync: `useEffect` updates `document.title`, cleanup reverts it to "WebPro" (`src/components/TitleEditor.jsx`)
2. Fetch a user from an API: loading and error states, runs once on mount (`src/components/UserProfile.jsx`)
3. Stopwatch with cleanup: `setInterval` inside `useEffect`, cleared in the cleanup (`src/components/Stopwatch.jsx`)

Live demo: `demo/` (built output).

## Run it

```
npm install
npm run dev
```

Rebuild the demo with `npx vite build --outDir demo --emptyOutDir`.
