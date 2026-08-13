Lab Results — static site

This folder contains the Lab Results prototype prepared for publishing.

Quick start

1. Install dependencies

```bash
cd "Lab Results"
npm install
```

2. Run locally

```bash
npm run dev
```

3. Build for production

```bash
npm run build
# output in dist/
```

Deploy to Vercel

- Connect this repository to Vercel and set:
  - Build Command: `npm run build`
  - Output Directory: `dist`

Notes

- The Vercel filesystem is ephemeral; use external storage for persistent uploads.
- This folder is a copy of the site in the workspace ready to be committed to GitHub.
