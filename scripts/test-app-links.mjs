import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const contract = JSON.parse(await readFile(new URL('../src/config/public-app-links.json', import.meta.url), 'utf8'));
const base = new URL(process.env.APP_LINK_TEST_BASE_URL ?? 'http://127.0.0.1:4311');
assert(['localhost', '127.0.0.1', '[::1]'].includes(base.hostname), 'HTTP tests run only against a local preview');
const request = (path, options = {}) => fetch(new URL(path, base), { redirect: 'manual', ...options });

for (const path of contract.paths) {
  test(`read fallback ${path} has no app data or install loop`, async () => {
    const response = await request(path);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
    const body = await response.text();
    assert.match(body, /Continue with Bonde/);
    assert.match(body, /Visit website/);
    assert.match(body, /Get help/);
    assert.doesNotMatch(body, /bonde:\/\/|intent:\/\/|window\.location|setTimeout\(/);
    assert.doesNotMatch(body, /<form\b/);
  });
}

test('query data is discarded before rendering, with same-origin clean redirect', async () => {
  const response = await request('/app/wallet?token=private-fixture-257&next=https://example.test&action=delete');
  assert.equal(response.status, 307);
  const location = new URL(response.headers.get('location'), base);
  assert.equal(location.origin, base.origin);
  assert.equal(location.pathname, '/app/wallet');
  assert.equal(location.search, '');
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.doesNotMatch(await response.text(), /private-fixture-257/);
  const clean = await request(response.headers.get('location'));
  assert.equal(clean.status, 200);
  assert.doesNotMatch(await clean.text(), /private-fixture-257|example\.test/);
});

for (const path of ['/app/fund-wallet','/app/withdraw','/app/create-card','/app/kyc','/app/cards/example/edit-rules','/app/transactions/example/receipt','/app/unknown']) {
  test(`unclaimed path remains unavailable: ${path}`, async () => assert.equal((await request(path)).status,404));
}
for (const path of ['/terms','/privacy']) {
  test(`website route stays a website page: ${path}`, async () => {
    const response = await request(path); assert.equal(response.status,200);
    assert.doesNotMatch(await response.text(), /<h1[^>]*>Continue with Bonde/);
  });
}
for (const path of ['/.well-known/assetlinks.json','/.well-known/apple-app-site-association']) {
  test(`deferred identities are not served as placeholders: ${path}`, async () => assert.equal((await request(path)).status,404));
}
test('HEAD supports the read fallback',async()=> {
  const response=await request('/app/home',{method:'HEAD'});
  assert.equal(response.status,200);assert.equal(await response.text(),'');
});
