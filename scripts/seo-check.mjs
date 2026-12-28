import assert from 'node:assert/strict';
import { contentPaths } from '../app/route-catalog.js';
import { isIndexingAllowed } from '../app/indexing-policy.js';

// This check intentionally targets only the local, non-indexable build.
const origin = 'http://127.0.0.1:3000';
const routeSet = new Set(contentPaths);
assert.equal(routeSet.size, contentPaths.length, 'duplicate routes');
for (const legal of [false, true]) for (const flag of [undefined, 'false', 'true']) for (const env of [undefined, 'preview', 'development', 'production']) {
  assert.equal(isIndexingAllowed(legal, flag, env), legal && flag === 'true' && env === 'production');
}
const titles = new Set();
const descriptions = new Set();
function attribute(tag, name) {
  return tag.match(new RegExp('(?:^|\\s)' + name + '=["\']([^"\']*)["\']', 'i'))?.[1];
}
for (const path of contentPaths) {
  const response = await fetch(origin + path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  const headTitle = html.match(/<title>([^<]+)<\/title>/i)?.[1];
  assert.ok(headTitle, path + ': title missing');
  assert.ok(!titles.has(headTitle), path + ': duplicate title');
  titles.add(headTitle);
  const meta = Array.from(html.matchAll(/<meta\b[^>]*>/gi), m => m[0]);
  const description = attribute(meta.find(tag => attribute(tag, 'name') === 'description') || '', 'content');
  assert.ok(description, path + ': description missing');
  assert.ok(!descriptions.has(description), path + ': duplicate description');
  descriptions.add(description);
  const robots = attribute(meta.find(tag => attribute(tag, 'name') === 'robots') || '', 'content') || '';
  assert.match(robots, /(?:^|[,\s])noindex(?:$|[,\s])/i, path + ': noindex missing');
  assert.match(robots, /(?:^|[,\s])nofollow(?:$|[,\s])/i, path + ': nofollow missing');
  assert.doesNotMatch(html, /<link\b[^>]*rel=["']canonical["']/i, path + ': preview canonical');
  assert.doesNotMatch(html, /<script\b[^>]*type=["']application\/ld\+json["']/i, path + ': preview JSON-LD');
  assert.equal((html.match(/<h1(?:\s|>)/gi) || []).length, 1, path + ': H1 count');
  for (const match of html.matchAll(/<a\b[^>]*href="(\/(?!\/)[^"]*)"/gi)) {
    const target = new URL(match[1], origin).pathname;
    assert.ok(routeSet.has(target), path + ': invalid internal route ' + target);
  }
  console.log('SEO preview OK:', path);
}
assert.match(await (await fetch(origin + '/robots.txt')).text(), /Disallow:\s*\//);
assert.doesNotMatch(await (await fetch(origin + '/sitemap.xml')).text(), /<loc>/);
assert.equal((await fetch(origin + '/llms.txt')).status, 404);
for (const path of ['/beratungsangebote/nicht-vorhanden', '/wissen/nicht-vorhanden']) assert.equal((await fetch(origin + path)).status,404,path);
console.log('SEO/GEO preview passed:', contentPaths.length, 'routes; triple gate matrix');
