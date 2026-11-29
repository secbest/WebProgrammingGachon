# Student Profile Editor

Week 13 (Monday) React Forms homework (K0126002 Web Programming).

- Fields: name, student ID (10 digits), major (dropdown), year (1-4 radio), bio, photo (file + preview) (`src/components/ProfileForm.jsx`)
- Validation: everything required, ID exactly 10 digits, bio at most 200 characters, photo must be an image under 2 MB (`src/validate.js`). Errors show next to each field and focus jumps to the first one.
- Live bio counter: "X / 200" while typing
- On submit: a "Profile Preview" card (`src/components/ProfilePreview.jsx`)
- Skills as tags: type a skill and press Enter or click "Add skill", x to remove; the tags also appear in the Profile Preview (`src/components/SkillTags.jsx`)

Live demo: `demo/` (built output).

## Run it

```
npm install
npm run dev
```

Rebuild the demo with `npx vite build --outDir demo --emptyOutDir`.
