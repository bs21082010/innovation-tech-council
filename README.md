# Innovation Tech Council

![CI](https://github.com/bs21082010/innovation-tech-council/actions/workflows/ci.yml/badge.svg)
![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)
![Next.js: 16](https://img.shields.io/badge/Next.js-16-0284c7.svg)
![Database: Prisma](https://img.shields.io/badge/ORM-Prisma-38bdf8.svg)

A full-stack **Next.js 16 + React 19 + Prisma** platform for the Innovation Tech Council featuring modern UI components, authentication (`next-auth`), analytics, mapping, and Vercel deployment support.

## Quick Start
```bash
cp .env.example .env
npm install
npx prisma db push
npm run dev
```

## Scripts
- `npm run dev` — Start development server
- `npm run build` — Generate Prisma client and build Next.js app
- `npm run lint` — Run ESLint
- `npm run db:push` — Push Prisma schema
- `npm run db:seed` — Seed database

## Deployment
Configured for Vercel via `vercel.json` using `prisma/schema.prod.prisma`.

## License
MIT — see [LICENSE](LICENSE).
