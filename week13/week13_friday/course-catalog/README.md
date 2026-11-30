# Course Catalog App (Practice Challenge)

Week 13 Friday practice challenge (React Router v6).

## The brief

1. `/` Home: welcome message with links to Courses and About
2. `/courses`: list of 5 courses (title + instructor + link to the detail page)
3. `/courses/:id`: detail page with the full info for one course (`useParams`)
4. `/about`: simple about page
5. `*`: 404 Not Found page with a link back home
6. Bonus: a Navbar that highlights the active link (`NavLink`)

The slide gave 3 courses; two more (Operating Systems, Machine Learning Programming) make the required 5. All course data is sample data in `src/data.js`.

## What I added on top

- Search, credits filter and sort on `/courses`, stored in the URL with `useSearchParams` (`#/courses?credits=3&sort=title`), with a "Clear filters" button
- "My list": add or remove courses from any card or detail page, shown on `/my-list` with a derived credit total and a badge count in the navbar. It is shared through a React context and saved in `localStorage`
- Detail page: breadcrumbs, previous/next course links, a Back button (`useNavigate(-1)`, falls back to `/courses` when opened directly) and a "Course not found" state for unknown ids
- The 404 route renders inside the layout, so the navbar stays
- Per-route page titles, scroll to top and focus on the content after each navigation, skip link, dark mode toggle
- `HashRouter`, so the built demo also works when `index.html` is opened from disk

Live demo: `demo/` (built output).

## Run it

```
npm install
npm run dev
```

Rebuild the demo with `npx vite build --outDir demo --emptyOutDir`.
