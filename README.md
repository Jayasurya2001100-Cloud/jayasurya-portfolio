# Jayasurya SM — personal brand site
React + TypeScript + Vite, deployed on Netlify.
## Run
`npm install` → `npm run dev` · build: `npm run build` (output `dist`)
## Deploy
Push to GitHub → Netlify "Add new site → Import from Git" → build `npm run build`, publish `dist` (set in netlify.toml; SPA redirect included). Set env vars from `.env.example`. Add domain in Netlify → Domain management. Enable Forms notifications in the Netlify dashboard.
## Update content (no component edits)
All content lives in `src/data/*.ts`. New project → add object to `projects.ts`; certification → `certifications.ts` (set `status`, `credentialId`, `verifyUrl`; image in `public/certs`); talk → `speaking.ts`; paper → `publications.ts`; article → `blog.ts`. Replace `#TODO-*` social URLs in `siteConfig.ts`. Images go in `public/`.
