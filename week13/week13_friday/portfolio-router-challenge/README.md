# 4-Page Portfolio App (Code Challenge, slide 28)

React Router v6, built from the challenge brief and then extended.

## The brief

- Shared `Layout` with NavBar + Footer (`src/Layout.jsx`, children render in `<Outlet />`)
- `/` Home: hero + 3 stat callouts (project count, technologies, years coding), all computed from `src/data.js`
- `/about` About: photo (initials avatar), bio, education, skills list
- `/projects` Projects: grid of `ProjectCard` components, filter by tech (`useState`-style `.filter`)
- `/projects/:id` ProjectDetail: full info from the data array, `useParams`, `useNavigate(-1)` Back button
- `NavLink` with active styling, `path="*"` 404 page, responsive layout with flexbox and CSS grid

## What I added on top

- Filters live in the URL with `useSearchParams` (`#/projects?tech=React&q=api&sort=title`): tech chips, a search box and a sort order, so a filtered view can be bookmarked or shared
- Technology tags on a project link back to the list already filtered by that tech
- Prev / next project links, breadcrumbs and a "Copy link" button on the detail page
- Back button falls back to `/projects` when the page was opened directly (nothing to go back to)
- A not-found state for unknown project ids, and the 404 route renders inside the layout so the nav stays
- Per-route page titles, scroll-to-top and focus on the content after each navigation (accessibility), skip link
- Dark mode toggle that remembers your choice
- `HashRouter`, so the built demo also works when `index.html` is opened from disk or from a static host

Live demo: `demo/` (built output).

## Run it

```
npm install
npm run dev
```

Rebuild the demo with `npx vite build --outDir demo --emptyOutDir`.
