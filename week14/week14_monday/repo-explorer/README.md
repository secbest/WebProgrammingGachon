# GitHub Repository Explorer (Practice Challenge, page 13)

Week 14 Monday practice challenge: build a React app that explores any GitHub user's public repositories.

1. A text input for a GitHub username
2. Fetches `https://api.github.com/users/{username}/repos?per_page=10&sort=updated` (through the custom `useFetch` hook)
3. A loading spinner while fetching
4. Repo cards: name, description, stars (⭐), language, last updated
5. An error message for invalid usernames (404)
6. Clicking a repo card opens it on GitHub (`html_url`)
7. Bonus: a language filter dropdown (built from the repos on the current page)

## What I added on top

- The request only runs when you press Search or Enter (not on every keystroke), so it does not burn through GitHub's 60-requests-an-hour limit
- Username format validation before any request is sent, with an accessible inline error
- Different messages for 404 (no such user), a network failure and GitHub's rate limit (with the time it resets), plus a "Try again" button
- Previous / Next paging (10 repos per page) and an "empty account" message
- Your last 5 searches are remembered (`localStorage`) as chips you can click
- Responses are cached for 10 minutes by `useFetch`, so going back to a page you already saw costs nothing
- The whole card is one keyboard-focusable link; relative "updated 3 days ago" with the exact date in a tooltip

Live demo: `demo/` (built output).

## Run it

```
npm install
npm run dev
```

Rebuild the demo with `npx vite build --outDir demo --emptyOutDir`.
