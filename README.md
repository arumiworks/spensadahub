# SPENSADA HUB

Official Design & Publication Center for SMP Negeri 1 Dawe Kudus.

The portal manages the school Canva template catalog, brand kit, academic calendar (July–June), design checklists, teacher PIC assignments, and publication progress. Creation and editing stay in Canva.

## Stack

- Node.js 26, pnpm 12
- React 19, Vite 8, Tailwind CSS 4
- Hono 5 API on Cloudflare Workers
- Cloudflare D1 + Drizzle ORM
- Cloudflare R2 for previews and brand assets
- GitHub Actions for CI and deploy

## Local development

```bash
pnpm install
pnpm run cf-typegen
pnpm run db:migrate:local
pnpm run dev
```

Open `http://localhost:5173`. An empty database redirects to `/setup`.

Optional local secrets: copy `.dev.vars.example` to `.dev.vars`.

## Checks

```bash
pnpm run typecheck
pnpm run lint
pnpm run test
pnpm run build
```

## Deploy

GitHub Actions deploys `main` after CI passes.

Required repository secrets:

- `CLOUDFLARE_API_TOKEN` with Workers Scripts Edit, D1 Edit, Workers R2 Storage Edit, and Account Settings Read
- `CLOUDFLARE_ACCOUNT_ID`

The deploy job provisions D1 (`spensadahub-db`) and R2 (`spensadahub-assets`) if needed, applies migrations from `drizzle/`, then runs `cf deploy`.

Optional Worker secrets (Google OAuth, Turnstile, R2 S3 keys) belong in the Cloudflare dashboard. See `.dev.vars.example`.
