# Festiva
1. `npm install`
2. Copy `.env.example` to `.env.local`; fill DATABASE_URL (Neon connection string), ADMIN_PASSWORD, ADMIN_SECRET (long random string).
3. `npm run db:setup` (creates tables + seed rows from schema.sql).
4. Local: `npx vercel dev` (needed for /api). Preview themes in dev: `?theme=christmas|newyear|after`.
5. Set VITE_PORTFOLIO_URL to your real portfolio URL (the footer link stays inert until you do).
6. Deploy to Vercel; set the same 3 env vars. Dashboard lives at /admin.
