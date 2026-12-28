import assert from 'node:assert/strict';
import test from 'node:test';

const origins = { website: process.env.WEBSITE_TEST_URL ?? 'http://127.0.0.1:3404', wishlist: process.env.WISHLIST_TEST_URL ?? 'http://127.0.0.1:3405' };
for (const origin of Object.values(origins)) assert(['localhost','127.0.0.1'].includes(new URL(origin).hostname), 'Boundary tests use isolated localhost previews only');
const request = (mode, path) => fetch(new URL(path, origins[mode]), { redirect: 'manual' });
for (const [path, anchor] of [['/features','features'],['/how-it-works','how-it-works']]) {
  test(`${path} resolves to its Figma owner in each build`, async () => {
    for (const mode of ['website','wishlist']) {
      const res = await request(mode,path); assert.equal(res.status,307);
      const target = new URL(res.headers.get('location'), origins[mode]);
      assert.equal(target.origin,origins[mode]); assert.equal(target.pathname,'/');
      assert.equal(target.hash,mode === 'website' ? '#'+anchor : '#waitlist');
    }
  });
}
test('wishlist excludes the main About page and marketing sitemap routes',async()=> {
  const about=await request('wishlist','/about'); assert.equal(about.status,307);
  assert.equal(new URL(about.headers.get('location'),origins.wishlist).hash,'#waitlist');
  const sitemap=await (await request('wishlist','/sitemap.xml')).text();
  assert.doesNotMatch(sitemap,/<loc>[^<]*\/(features|how-it-works|about)<\/loc>/);
  assert.match(sitemap,/\/privacy<\/loc>/); assert.match(sitemap,/\/terms<\/loc>/);
});
test('main landing has real section targets and honest wishlist acquisition',async()=> {
  const body=await (await request('website','/')).text();
  for(const id of ['how-it-works','features','faq']) assert.match(body,new RegExp('id="'+id+'"'));
  assert.match(body,/https:\/\/www\.usebonde\.com\/#waitlist/);
  assert.doesNotMatch(body,/<form\b/);
});
test('wishlist keeps its four-field form and working signup fragment',async()=> {
  const body=await (await request('wishlist','/')).text();
  assert.match(body,/id="waitlist"/);
  for(const name of ['firstName','lastName','email','phone']) assert.match(body,new RegExp('name="'+name+'"'));
});

for (const path of ['/guides','/updates','/careers']) {
  test(`${path} is a real main page and stays outside the wishlist build`,async()=> {
    const main=await request('website',path); assert.equal(main.status,200);
    assert.match(await main.text(),/information-hero/);
    const wishlist=await request('wishlist',path); assert.equal(wishlist.status,307);
    assert.equal(new URL(wishlist.headers.get('location'),origins.wishlist).hash,'#waitlist');
  });
}
for (const path of ['/security','/ai-policy']) {
  test(`${path} remains available as information in both builds`,async()=> {
    for (const mode of ['website','wishlist']) {
      const response=await request(mode,path); assert.equal(response.status,200);
      const body=await response.text(); assert.match(body,/<h1/);
      assert.doesNotMatch(body,/<form\b/);
    }
  });
}
test('footer has real destinations and no unconfigured Facebook placeholder',async()=> {
  const body=await(await request('website','/')).text();
  for (const path of ['/guides','/updates','/careers','/security']) assert.match(body,new RegExp('href="'+path+'"'));
  assert.doesNotMatch(body,/Facebook, coming soon|title="Coming soon"/);
  for (const path of ['/about','/contact','/privacy','/terms']) assert.equal((await request('website',path)).status,200);
});
test('all FAQ answers contain approved pre-release information',async()=> {
  const body=await(await request('website','/')).text();
  assert.match(body,/post-trial pricing have not been announced/);
  assert.match(body,/Team workspaces and invitations have not been announced/);
  assert.doesNotMatch(body,/Contact our team<\/a> for more information/);
});
test('Contact keeps bounded enquiry context and blocks pre-hydration native submission',async()=> {
  for (const [topic,subject] of [['careers','Careers enquiry'],['security','Security enquiry'],['ai','AI usage question']]) {
    const body=await(await request('website','/contact?topic='+topic)).text();
    const input=body.match(/<input\b[^>]*id="contact-subject"[^>]*>/)?.[0];
    assert(input); assert(input.includes(`value="${subject}"`));
    assert.match(body,/<form\b[^>]*method="post"/);
    const button=body.match(/<button\b[^>]*type="submit"[^>]*>/)?.[0]; assert(button); assert.match(button,/disabled/);
  }
  const unknown=await(await request('website','/contact?topic=unknown-topic')).text();
  assert.match(unknown.match(/<input\b[^>]*id="contact-subject"[^>]*>/)[0],/value=""/);
});
