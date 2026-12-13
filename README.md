# Prashik Bhimte portfolio

This repository contains the React/Vite portfolio in [`frontend/`](frontend/). The public pages are maintained in Git. The homepage features three projects, and the Projects page contains the full case study archive.

## Local preview

```powershell
cd frontend
npm ci
npm run dev
```

Open `http://localhost:5173/`. Run `npm run build` before releasing changes.

## Deployment

The frontend Vercel project should use `frontend` as its Root Directory, `npm run build` as its build command, and `dist` as its output directory. `main` is the intended production branch. `version2.0` and `version1.0` remain as historical branches. Review the deployment settings and a preview build before changing production branch tracking.

The public pages do not require a backend. The email link works independently. To enable the optional message form, set `VITE_CONTACT_API_URL` to the origin of the separate `Portfolio-Server` contact service. Do not commit environment files or credentials.

See [MAINTENANCE.md](MAINTENANCE.md) for editing and release notes.
