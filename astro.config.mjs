// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://portfolio.parampreetsingh.dev',
  integrations: [mdx()],
  // Old project URLs (renamed to codenames for privacy) keep working.
  redirects: { '/projects/drip': '/projects/arena/', '/projects/tally': '/projects/ledger/', '/projects/cloudwatcher': '/projects/beacon/' },
  devToolbar: { enabled: false }, // overlaps the OS dock

  adapter: cloudflare({ imageService: 'compile' })
});
