# GROWSCA Website (`https://growsca.in`)

Official business growth & digital strategy agency website for **GROWSCA** — *Your Growth. Our Strategy.*

Built with **React 18, Vite, TypeScript, Tailwind CSS, Lucide Icons, and Framer Motion**, configured for zero-config **GitHub + Vercel** deployment.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run lint
npm run build
npm run preview
```

## Deployment on Vercel via GitHub

1. Push this repository to GitHub.
2. Open [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
3. Vercel automatically detects **Vite** (`vercel.json` is already configured with SPA rewrites and security headers).
4. Click **Deploy**.
5. Go to **Project Settings -> Domains**, add `growsca.in` (and `www.growsca.in`), and apply the exact DNS `A` and `CNAME` records displayed by Vercel at your domain registrar.
