/** Generate exact permanent redirects from the finished, canonical sitemap. */
export function staticSlashRedirects(sitemap) {
  const paths = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => {
    const url = new URL(match[1]);
    if (url.origin !== 'https://convertdigits.com' || url.search || url.hash ||
        !/^\/(?:[a-z0-9-]+\/)*$/.test(url.pathname)) {
      throw new Error('Unexpected canonical sitemap URL: ' + url.href);
    }
    return url.pathname;
  }))].filter(path => path !== '/');
  if (!paths.length || paths.length > 2000) throw new Error('Invalid static redirect count.');
  return '# Generated from the canonical sitemap at build time.\n' +
    paths.map(path => path.slice(0, -1) + ' ' + path + ' 301').join('\n') + '\n';
}
