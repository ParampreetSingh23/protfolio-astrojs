// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://portfolio.parampreetsingh.dev',
  integrations: [mdx()],
  redirects: {
    '/resume.pdf': '/#contact',
    '/projects/drip': '/projects/arena/',
    '/projects/tally': '/projects/ledger/',
    '/projects/cloudwatcher': '/projects/beacon/',
    '/projects/campusbarter': '/#projects',
  },
  devToolbar: { enabled: false }, // overlaps the OS dock

  adapter: cloudflare({ imageService: 'compile' })
});
