# Gavin's personal website

Astro site deployed on Vercel. The Projects section reads from the `site_projects` table in Supabase
(seeded from the Project Ledger Google Sheet). Only rows with `show_on_site = true` are public.

```sh
cp .env.example .env   # fill in the Supabase URL and publishable key
npm install
npm run dev
```

Pages render on Vercel and are cached for 5 minutes, so table edits appear without a redeploy.
