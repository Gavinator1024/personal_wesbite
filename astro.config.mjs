import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Pages render on Vercel and are cached for 5 minutes (ISR), so edits to the
// Supabase projects table show up without a redeploy.
export default defineConfig({
  output: 'server',
  adapter: vercel({ isr: { expiration: 300 } }),
});
