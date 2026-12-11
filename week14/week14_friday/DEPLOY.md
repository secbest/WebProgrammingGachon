# Deploying the Node.js lab server (live URL)

GitHub Pages only serves static files, so a Node.js server needs a host that runs Node. This project is ready for
[Render](https://render.com) (free plan, sign in with GitHub). It takes about five minutes.

## Option A: Blueprint (fastest)

1. Go to https://dashboard.render.com and sign in with GitHub.
2. **New +** -> **Blueprint** -> choose the repository `secbest/WebProgrammingGachon`. Render reads `render.yaml` in the repo root.
3. Click **Apply**. It creates one web service, `node-lab`, builds it with `npm install` and starts it with `npm start`.
4. When the deploy says **Live**, copy the address at the top of the service page, for example `https://node-lab-abcd.onrender.com`.
5. Open `<that address>/` (it answers `Welcome`) and `<that address>/time`.

## Option B: by hand (same result)

**New +** -> **Web Service** -> pick the repository, then set:

| Setting | Value |
|---|---|
| Root Directory | `week14/week14_friday/node-lab` |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance type | Free |

No environment variables are required. Render sets `PORT` itself, and `src/config.js` reads it.

## After it is live

Put the address in `node-lab/demo/config.js` (`window.LAB_SERVER_URL = 'https://...'`), commit and push. The live tester page
(`node-lab/demo/index.html`, linked from the Week 14 page) then opens already connected to your server.

## Good to know

- **Free instances go to sleep** after about 15 minutes without a request. The first request after that can take up to a minute while
  the server wakes up; the tester page says so while it waits.
- **The disk is temporary** on the free plan. The lab server only *reads* `data/data.json` (which is part of the repository), so this does not matter here.
- The lab server sends `Access-Control-Allow-Origin: *` because every route is a harmless read-only `GET`. Set `ALLOWED_ORIGINS` in the
  service's environment to limit it to your own site.

## The portfolio API (optional)

`secbest/portfolio` has its own `render.yaml` for the Node.js API in `server/`; see "Deploying the API" in that repository's README.
