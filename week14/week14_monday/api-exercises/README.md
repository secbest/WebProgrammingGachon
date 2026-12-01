# API Integration Practice Exercises (Week 14 Monday)

The four study-guide exercises, each with the question, the answer and a live demo (data from `jsonplaceholder.typicode.com`):

1. Why you cannot mark the `useEffect` callback itself `async`: wrong vs right snippets and a live example of the inner-async pattern (`src/pages/Exercise1.jsx`)
2. A `PostDetail` component that fetches post #1 with loading, error and an `AbortController` cleanup. The demo can also load a missing post to show the error path (`src/pages/Exercise2.jsx`)
3. `JSON.parse(text)` vs `response.json()`: parse your own text (and break it to see the `SyntaxError`), and fetch a post both ways to see the same data (`src/pages/Exercise3.jsx`)
4. Checking `res.status`, `res.ok` and the `content-type` header before parsing: inspect a normal response, a 404, and a 200 response that is HTML instead of JSON (`src/pages/Exercise4.jsx`)

Live demo: `demo/` (built output).

## Run it

```
npm install
npm run dev
```

Rebuild the demo with `npx vite build --outDir demo --emptyOutDir`.
