import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contentPaths } from '../app/route-catalog.js';
import { isIndexingAllowed } from '../app/indexing-policy.js';
import { partnerOffers, publicPartnerUrl } from '../app/partner-offers.mjs';

for (const value of [null, undefined, '', 'javascript:alert(1)', '//example.com', 'http://example.com', 'https://user:pass@example.com', ' https://example.com', 'https://example.com/#fragment']) assert.equal(publicPartnerUrl(value), null);
assert.equal(publicPartnerUrl('https://example.com/ref?code=test'), 'https://example.com/ref?code=test');

// This check intentionally targets only the local, non-indexable build.
const origin = 'http://127.0.0.1:3000';
const routeSet = new Set(contentPaths);
assert.equal(routeSet.size, contentPaths.length, 'duplicate routes');
// Shared with CES-SALES-0001. No network access or live intake is involved.
const intakeCatalog = JSON.parse(readFileSync(new URL('../docs/contracts/camaleo-website-intake-v1.json', import.meta.url), 'utf8'));
assert.equal(intakeCatalog.version, 1);
assert.equal(intakeCatalog.source, 'camaleo-website');
for (const [offer, intents] of Object.entries(intakeCatalog.offers)) {
  assert.ok(routeSet.has('/' + offer), 'CES offer route missing: ' + offer);
  assert.ok(intents.includes('consultation'), 'CES consultation missing: ' + offer);
}
assert.ok(intakeCatalog.offers.placetel.includes('referral-inquiry'));
assert.ok(intakeCatalog.offers.hornetsecurity.includes('preregistration-inquiry'));
for (const slug of Object.keys(partnerOffers)) assert.ok(Object.hasOwn(intakeCatalog.offers, slug), 'CES partner context missing: ' + slug);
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
  const partner = partnerOffers[path.slice(1)];
  if (partner) {
    assert.match(html, /<section\b[^>]*aria-labelledby="partner-offer-title"/, path + ': partner CTA missing');
    assert.ok(html.includes(partner.contactLabel), path + ': partner contact missing');
    const url = publicPartnerUrl(partner.publicUrl);
    const anchor = [...html.matchAll(/<a\b[^>]*>/gi)].map(m => m[0]).find(tag => attribute(tag, 'aria-describedby') === 'partner-disclosure');
    if (url) {
      assert.ok(anchor && attribute(anchor, 'rel')?.split(/\s+/).includes('sponsored'), path + ': partner link not qualified');
      assert.ok(html.includes('id="partner-disclosure"'), path + ': partner disclosure missing');
    } else {
      assert.equal(anchor, undefined, path + ': unconfigured external partner link');
    }
  }
  console.log('SEO preview OK:', path);
}
assert.match(await (await fetch(origin + '/robots.txt')).text(), /Disallow:\s*\//);
assert.doesNotMatch(await (await fetch(origin + '/sitemap.xml')).text(), /<loc>/);
assert.equal((await fetch(origin + '/llms.txt')).status, 404);
for (const path of ['/beratungsangebote/nicht-vorhanden', '/wissen/nicht-vorhanden']) assert.equal((await fetch(origin + path)).status,404,path);
console.log('SEO/GEO preview passed:', contentPaths.length, 'routes; triple gate matrix');
