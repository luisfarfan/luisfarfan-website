import assert from 'node:assert/strict';

const base = new URL(process.argv[2] ?? 'http://127.0.0.1:4391');

async function check(path, status, marker) {
  const url = new URL(path, base);
  let response;
  for (let attempt = 1; attempt <= 4; attempt++) {
    response = await fetch(url, { redirect: 'manual' });
    if (response.status === status && (!marker || (await response.text()).includes(marker))) return response;
    if (attempt === 4) break;
    await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
  }
  throw new Error(`${url} did not return the expected ${status} or content (${response?.status})`);
}

await Promise.all([
  check('/', 200, 'Luis Farfán'),
  check('/projects/proxima/', 200, '214store'),
  check('/en/projects/nivuki/', 200, '/media/nivuki-demo.mp4'),
  check('/writing/verifiable-code-changes/', 200, 'hreflang="en"'),
  check('/writing/shared-inventory/', 200, 'data-language="sql"'),
  check('/en/writing/tags/commerce/', 200, 'One unit, several sales channels'),
  check('/writing/archive/', 200, 'Inspeccionar un repositorio'),
  check('/en/writing/series/agentic-engineering/', 200, 'Tell a failed test'),
  check('/writing/codereborn-engine/', 200, 'data-language="mermaid"'),
  check('/rss.xml', 200, '<language>es</language>'),
  check('/en/rss.xml', 200, '<language>en</language>'),
  check('/en/rss.xml', 200, '/changelog/#rein-v2-1-2</link>'),
  check('/sitemap-index.xml', 200, 'sitemap-0.xml'),
  check('/robots.txt', 200, 'https://luisfarfan.me/sitemap-index.xml'),
  check('/media/social.jpg', 200),
  check('/unexpected-route-for-smoke-test/', 404, 'noindex'),
  check('/en/unexpected-route-for-smoke-test/', 404, '<html lang="en">'),
]);

const legacy = await check('/en/blog/fuzo/', 301);
assert.equal(new URL(legacy.headers.get('location'), base).pathname, '/en/writing/fuzo/');
console.log(`Static site smoke checks passed at ${base.origin}`);
