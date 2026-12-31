import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { staticSlashRedirects } from '../src/lib/static-redirects.mjs';

test('Pure static assets configuration: no Worker script, API, or paid bindings', () => {
  const config = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
  assert.equal(config.main, undefined);
  assert.equal(config.send_email, undefined);
  assert.equal(config.ratelimits, undefined);
  assert.equal(config.assets.binding, undefined);
  assert.equal(config.assets.run_worker_first, undefined);
  assert.equal(config.assets.directory, './dist');
  assert.equal(config.assets.html_handling, 'auto-trailing-slash');
  assert.equal(config.assets.not_found_handling, '404-page');
  assert.equal(config.workers_dev, false);
  assert.equal(config.preview_urls, false);
});

test('301 rules cover exact canonical directory URLs only, not root, unknown paths or API', () => {
  const sitemap = '<loc>https://convertdigits.com/</loc><loc>https://convertdigits.com/about/</loc><loc>https://convertdigits.com/tools/roman-numerals/</loc>';
  assert.deepEqual(staticSlashRedirects(sitemap).trim().split('\n').slice(1), [
    '/about /about/ 301',
    '/tools/roman-numerals /tools/roman-numerals/ 301'
  ]);
  assert.throws(() => staticSlashRedirects('<loc>https://elsewhere.example/about/</loc>'));
  assert.throws(() => staticSlashRedirects('<loc>https://convertdigits.com/about/?x=1</loc>'));
});
