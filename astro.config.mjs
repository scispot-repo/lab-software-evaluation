// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// Do not set `base` for production: Webflow Cloud sets it from the environment's
// mount path (/md) at build time and overwrites anything committed here.
// LOCAL_MOUNT=/md is only for local tests so local URLs match production.
const localMount = process.env.LOCAL_MOUNT;

export default defineConfig({
  output: 'server',
  // No images, no sessions: keep the Worker free of KV / Images bindings.
  adapter: cloudflare({ imageService: 'passthrough' }),
  session: false,
  trailingSlash: 'ignore',
  ...(localMount ? { base: localMount } : {}),
});
