# Multi-Step Registration (Code Challenge)

Week 13 (Monday) code challenge, slide 29 (K0126002 Web Programming): a 3-step registration wizard.

- Step 1, Personal info: name (required, min 2 characters), email (must match an email regex)
- Step 2, Account setup: username (min 3 characters, no spaces), password (min 8 characters), confirm password (must match)
- Step 3, Preferences: role (Student / TA / Instructor radio buttons), newsletter checkbox, read-only review summary
- Each step is validated before "Next" is enabled (`src/validate.js`)
- Progress is shown as "Step 2 of 3" with a bar (`src/components/StepProgress.jsx`)
- "Previous" keeps the data already entered: one state object holds every step (`src/components/Wizard.jsx`)
- Extras beyond the challenge: progress is saved in `localStorage` (passwords are never saved), a password strength meter, a show/hide passwords toggle, "Edit" links in the review summary that jump back to a step, and a re-check of every step before the final submit
- Final submit: `console.log(fullFormObject)` (the confirm-password field is left out, it is only a check)

Live demo: `demo/` (built output).

## Run it

```
npm install
npm run dev
```

Rebuild the demo with `npx vite build --outDir demo --emptyOutDir`.
