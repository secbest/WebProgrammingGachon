# React Router Practice Exercises (Week 13 Friday)

The four study-guide exercises. Each page has the question, the answer and a live demo:

1. `Link` vs `<a href>`: a counter held in React state survives a `Link` click but is lost on a plain anchor (`src/pages/Exercise1.jsx`)
2. `useParams` for `/products/:productId/reviews/:reviewId` (`src/pages/Exercise2.jsx`)
3. `navigate('/success', { replace: true })` after a form submit, so Back skips the form (`src/pages/Exercise3.jsx`)
4. `<Outlet />` in a layout, between a header and a footer (`src/pages/Exercise4.jsx`, `src/App.jsx`)

`HashRouter` is used so the built demo also works when `index.html` is opened from disk.

Live demo: `demo/` (built output).

## Run it

```
npm install
npm run dev
```

Rebuild the demo with `npx vite build --outDir demo --emptyOutDir`.
