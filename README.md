# ONTIC PRIOR Official Website

React + Vite frontend for **ONTIC PRIOR** — configured for automatic deployment to **GitHub Pages** via GitHub Actions.

## Connecting the Separate Backend

Only the static React frontend is hosted on GitHub Pages. To connect the separately hosted Node.js + SQLite backend (`store/backend`), add a GitHub Actions Repository Variable under **Settings → Secrets and variables → Actions → Variables**:

- `VITE_API_BASE_URL` = `https://<your-deployed-backend-domain>`

Push a commit to `main` (or trigger **Actions → Deploy ONTIC PRIOR Website to GitHub Pages → Run workflow**) to rebuild and publish with the configured API endpoint.

## Local Development

```bash
npm install
npm run dev
```

## Production Build (GitHub Pages subpath)

```bash
VITE_BASE_PATH=/ontic-prior-website/ npm run build
```
