# GitHub API Portfolio (Code Challenge, slide 31)

Week 14 Monday code challenge: a portfolio whose Projects page uses real GitHub data (React Router v6 + a custom `useFetch` hook). Live data for `secbest`; change `USERNAME` in `src/config.js` to show anyone else.

## The brief

1. Fetch the repos: `https://api.github.com/users/{USERNAME}/repos?sort=updated&per_page=...` (`src/github.js`)
2. `RepoCard` with name, description, language badge, stars, forks, `html_url` (GitHub link), `homepage` (live demo link) and topics (`src/components/RepoCard.jsx`)
3. Language filter built from the data: All | JavaScript | CSS | Python ... using `useState`-style `.filter` on the repos array (`src/pages/Projects.jsx`)
4. `/projects/:name` detail page: fetches the single repo, shows description, stats and the **last 5 commits** (`src/pages/ProjectDetail.jsx`)
5. `useFetch` hook used everywhere (`src/hooks/useFetch.js`)

## What I added on top

- `useFetch` also turns HTTP errors into readable messages, shows GitHub's **rate-limit** reset time, **caches** responses for 10 minutes (the unauthenticated API allows only 60 requests an hour), skips the request while the url is `null`, and has `refetch()` for a "Try again" button
- Home page: profile (avatar, bio, followers) and numbers computed from the repo list, plus a **language mix bar**
- Projects: search, sort (updated / name / stars) and "Show more" paging; the filters live in the URL (`#/projects?lang=CSS&sort=name`)
- Detail page: a **language breakdown** from the `/languages` endpoint, repo and commits requests chained (the commits request waits for the repo), a "Repository not found" state for 404s
- Repos with no description, no language or no topics are handled gracefully
- Accessible loading spinner (`role="status"`), error alerts, skip link, focus moved to the content on navigation, dark mode
- `HashRouter`, so the built demo also opens from disk

Live demo: `demo/` (built output).

## Run it

```
npm install
npm run dev
```

Rebuild the demo with `npx vite build --outDir demo --emptyOutDir`.
