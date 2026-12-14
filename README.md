# Gavin's personal website

Astro site deployed on Vercel. The Projects section reads from the `site.projects` table in Supabase
(seeded from the Project Ledger Google Sheet). Only rows with `show_on_site = true` are public.
The `site` schema keeps this data apart from other apps in the same free Supabase project. Until `site`
is added to the project's exposed schemas, the site reads it through the read-only view `public.site_projects`.

```sh
cp .env.example .env   # fill in the Supabase URL and publishable key
npm install
npm run dev
```

Pages render on Vercel and are cached for 5 minutes, so table edits appear without a redeploy.
