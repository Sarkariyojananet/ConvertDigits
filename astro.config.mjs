import { defineConfig } from 'astro/config';
export default defineConfig({ site: 'https://convertdigits.com', output: 'static', trailingSlash: 'always', build: { format: 'directory' } });
