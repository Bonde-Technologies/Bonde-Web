"""Read-only checks for the segmented web audit and source/evidence boundaries."""
import hashlib
import json
import re
import subprocess
from pathlib import Path
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
proof = json.loads((HERE / 'verification.json').read_text())
for bucket in ['source_sha256', 'context_source_sha256', 'evidence_sha256']:
    for name, digest in proof[bucket].items():
        assert hashlib.sha256((ROOT / name).read_bytes()).hexdigest() == digest, name
assert proof['mode'] == 'implementation_local_review_no_deployment'
assert proof['deployment'] == 'not_performed' and proof['mobile_signing'] == 'deferred'
assert subprocess.check_output(['git', '-C', '../Bonde-Mobile', 'rev-parse', '--short=8', 'HEAD'], cwd=ROOT, text=True).strip() == proof['mobile_commit']
assert not subprocess.check_output(['git', '-C', '../Bonde-Mobile', 'status', '--porcelain'], cwd=ROOT)
audit = json.loads((HERE / 'audit.json').read_text())
assert len(audit['findings']) == 63
assert [x['id'] for x in audit['findings']] == [f'WEB-{i:03}' for i in range(1, 64)]
assert sum(x['status'] == 'open' and x['kind'].startswith('confirmed_') for x in audit['findings']) == 16
assert {x['id'] for x in audit['findings'] if x['status'] == 'approved_exception'} == {'WEB-007', 'WEB-008', 'WEB-009', 'WEB-013'}
checklist = (HERE / 'checklist.md').read_text()
assert len(re.findall(r'^- \[ \] \*\*WEB-', checklist, re.M)) == 22
assert len(re.findall(r'^- \[x\] \*\*WEB-', checklist, re.M)) == 41
for f in audit['findings']:
    checked = 'x' if f['status'] in ['approved_exception','resolved_locally'] else ' '
    assert f"- [{checked}] **{f['id']} — {f['title']}**" in checklist
approval = json.loads((HERE / 'approvals/2026-12-27-wishlist-form.json').read_text())
assert len(approval['closed_ids']) == 4
s02sizes = json.loads((HERE / 'segments/02-header-navigation-hero/responsive-metrics.json').read_text())
assert [r['width'] for r in s02sizes] == [1440, 1024, 768, 390, 320]
assert [r['height'] for r in s02sizes] == [1100, 768, 1024, 844, 568]
assert all(r['documentWidth'] <= r['width'] for r in s02sizes)
assert all(r['anchors'] == [{'exists': True, 'id': 'features'}, {'exists': True, 'id': 'how-it-works'}, {'exists': False, 'id': 'faq'}] for r in s02sizes)
s03sizes = json.loads((HERE / 'segments/03-request-to-done/responsive-metrics.json').read_text())
assert [(r['width'], r['height']) for r in s03sizes] == [(1440,1100),(1024,768),(768,1024),(390,844),(320,568)]
assert all(r['documentWidth'] <= r['width'] and len(r['steps']) == 4 for r in s03sizes)
assert all(r['interactiveElements'] == 0 and r['previousSection'] == 'features' for r in s03sizes)
assert all(all(step['opacity'] == '1' for step in r['steps']) for r in s03sizes)
s04sizes = json.loads((HERE / 'segments/04-more-than-a-wallet/responsive-metrics.json').read_text())
assert [(r['width'],r['height']) for r in s04sizes] == [(1440,1100),(1024,768),(768,1024),(390,844),(320,568)]
assert all(r['documentWidth'] <= r['width'] and len(r['cards']) == 6 for r in s04sizes)
assert all(r['headingCount'] == 0 and r['interactiveElements'] == 0 and r['images'] == 0 for r in s04sizes)
assert all(all(c['titleTag'] == 'DIV' and c['opacity'] == '1' for c in r['cards']) for r in s04sizes)
s05sizes = json.loads((HERE / 'segments/05-cards-with-purpose/responsive-metrics.json').read_text())
assert [(r['width'],r['height']) for r in s05sizes] == [(1440,1100),(1024,768),(768,1024),(390,844),(320,568)]
assert all(r['documentWidth'] <= r['width'] and not r['cardPurposeTitlePresent'] and not r['carouselControls'] for r in s05sizes)
assert all(len(r['sectionHeadings']) == 5 for r in s05sizes)
s06sizes = json.loads((HERE / 'segments/06-beyond-manual-payment/responsive-metrics.json').read_text())
assert [(r['width'],r['height']) for r in s06sizes] == [(1440,1100),(1024,768),(768,1024),(390,844),(320,568)]
assert all(r['documentWidth'] <= r['width'] and not r['aiSectionPresent'] for r in s06sizes)
assert all(r['aiFeatureControls'] == 0 and r['mainFormControls'] == 0 for r in s06sizes)
s07sizes = json.loads((HERE / 'segments/07-faq/responsive-metrics.json').read_text())
assert [(r['width'],r['height']) for r in s07sizes] == [(1440,1100),(1024,768),(768,1024),(390,844),(320,568)]
assert all(r['documentWidth'] <= r['width'] and not r['faqPresent'] and not r['faqAnchor'] for r in s07sizes)
assert all(r['accordionControls'] == 0 and not r['helpLinks'] for r in s07sizes)
contact = json.loads((HERE / 'segments/07-faq/contact-handoff.json').read_text())
assert contact['contactUrl'].endswith('/contact') and contact['returnUrl'].endswith(':3403/') and not contact['submitted']
s08sizes = json.loads((HERE / 'segments/08-closing-cta/responsive-metrics.json').read_text())
assert [(r['width'],r['height']) for r in s08sizes] == [(1440,1100),(1024,768),(768,1024),(390,844),(320,568)]
assert all(r['documentWidth'] <= r['width'] and r['images'] == 0 and r['opacity'] == '1' for r in s08sizes)
assert all(r['links'] == [{'href':'/contact','text':'Get started'}] for r in s08sizes)
cta_contact = json.loads((HERE / 'segments/08-closing-cta/contact-handoff.json').read_text())
assert cta_contact['contactUrl'].endswith('/contact') and cta_contact['returnUrl'].endswith(':3403/') and not cta_contact['submitted']
s09sizes = json.loads((HERE / 'segments/09-shared-footer/responsive-metrics.json').read_text())
assert [(r['width'],r['height']) for r in s09sizes] == [(1440,1100),(1024,768),(768,1024),(390,844),(320,568)]
assert all(r['documentWidth'] <= r['width'] and [x['href'] for x in r['links']] == ['/privacy','/terms','mailto:usebonde@gmail.com'] for r in s09sizes)
footer_links = json.loads((HERE / 'segments/09-shared-footer/link-checks.json').read_text())
assert footer_links['keyboard']['tabFromPrivacy'] == '/terms'
assert footer_links['keyboard']['tabFromTerms'] == 'mailto:usebonde@gmail.com'
assert [r['url'].split(':3403')[-1] for r in footer_links['legal']] == ['/privacy','/terms']
assert all(r['returnUrl'].endswith(':3403/') and r['links'] == ['/privacy','/terms','mailto:usebonde@gmail.com'] for r in footer_links['legal'])
sizes = json.loads((HERE / 'segments/01-wishlist/responsive-metrics.json').read_text())
assert [r['width'] for r in sizes] == [320, 390, 768, 1024]
assert all(r['documentWidth'] <= r['width'] for r in sizes)
inventory = json.loads((HERE / 'segments/10-frame-inventory/inventory.json').read_text())
assert {x['node'] for x in inventory['primary_owners']} == {'1381:20472','1654:56281','1891:63349','1891:63660'}
assert len(inventory['desktop_children']) == 10 and inventory['rendered_sections'] == 8
assert inventory['muted_nonrendering_layers'] == ['Problem and positioning','Prcing']
assert len(inventory['assets']) == 17 and len(inventory['sandbox']) == 10
assert inventory['sixth_card_title']['verbatim'] == 'Budget-Lockrd Card'
assert 'Budget-Lockrd Card' in (HERE / 'segments/10-frame-inventory/reference/sixth-card-title.txt').read_text()
for item in inventory['assets']:
    assert (HERE / 'segments/10-frame-inventory' / item['image']).is_file()
    assert (HERE / 'segments/10-frame-inventory' / item['inspector']).is_file()
s11sizes = json.loads((HERE / 'segments/11-legal-policies/responsive-metrics.json').read_text())
assert len(s11sizes) == 10
for route in ['privacy','terms']:
    observations = [x for x in s11sizes if x['url'].endswith('/'+route)]
    assert [(x['width'],x['height']) for x in observations] == [(1440,1100),(1024,768),(768,1024),(390,844),(320,568)]
    assert all(x['documentWidth'] <= x['width'] and x['h1']['opacity'] == '1' and x['body']['opacity'] == '1' for x in observations)
    assert all(x['tabs'] == 0 and not x['faq'] for x in observations)
    assert all(x['policyNavigation'] == [{'name':'Legal','links':['/privacy','/terms','mailto:usebonde@gmail.com']}] for x in observations)
s11flows = json.loads((HERE / 'segments/11-legal-policies/link-checks.json').read_text())
assert s11flows['termsToPrivacy']['url'].endswith('/privacy') and s11flows['privacyToTerms']['url'].endswith('/terms')
assert s11flows['contactBack']['url'].endswith('/privacy') and s11flows['home']['url'].endswith(':3403/')
assert all(s11flows[key]['url'].endswith('/contact') and not s11flows[key]['submitted'] for key in ['privacyContact','termsContact'])
build_dir = HERE / 'segments/13-website-build'
for file in ['main-metrics.json','wishlist-metrics.json']:
    observations = json.loads((build_dir / file).read_text())
    assert [x['width'] for x in observations] == [1440,1024,768,390,320]
    assert all(x['documentWidth'] <= x['width'] for x in observations)
    if file == 'main-metrics.json':
        assert all(not x['images'] and not x['headingsOutside'] for x in observations)
form_baseline = json.loads((HERE / 'approved-form-baseline.json').read_text())
assert hashlib.sha256((ROOT / 'src/components/waitlist/waitlist-form.tsx').read_bytes()).hexdigest() == form_baseline['source_sha256']
assert hashlib.sha256((ROOT / 'src/components/ui/input.tsx').read_bytes()).hexdigest() == form_baseline['shared_input_sha256']
form_proof = json.loads((build_dir / 'form-preservation.json').read_text())
assert [x['width'] for x in form_proof['matches']] == [1440,390]
assert all(x['all_captured_field_and_button_properties_equal'] for x in form_proof['matches'])
ui = json.loads((build_dir / 'ui-checks.json').read_text())
assert ui['menu'] == {'expanded':'false','focus':'Open menu'}
assert ui['carouselEnd']['endDisabled'] and ui['carouselEnd']['lastRight'] <= ui['carouselEnd']['trackRight']
assert ui['faqKeyboard'] and ui['sectionNavigation'] == {'hash':'#features','menuOpen':False,'target':True}
assert {x['id'] for x in audit['findings'] if x['status'] == 'resolved_locally'} == {
    f'WEB-{n:03}' for n in [1,2,3,4,5,6,16,17,20,22,23,24,25,26,27,28,34,39,41,42,44,47,48,49,50,52,53,54,55,56,57,58,59,60,61,62,63]
}
s14 = HERE / 'segments/14-remaining-gaps'
main = json.loads((s14 / 'main-metrics.json').read_text())
pages = json.loads((s14 / 'page-metrics.json').read_text())
wishlist = json.loads((s14 / 'wishlist-metrics.json').read_text())
assert len(main) == 5 and len(pages) == 50 and len(wishlist) == 5
for row in main + pages + wishlist:
    assert row['documentWidth'] <= row['width']
    assert not row.get('outsideHeadings', [])
assert all(len(r['cards']) == 6 and all(c['loaded'] for c in r['cards']) for r in main)
assert all(len(r['faq']) == 6 and all(len(q['answer']) > 100 for q in r['faq']) for r in main)
s14form = json.loads((s14 / 'form-preservation.json').read_text())
assert s14form['source_and_shared_input_unchanged']
assert [x['width'] for x in s14form['matches']] == [1440,1024,768,390,320]
assert all(x['all_captured_field_and_button_properties_equal'] for x in s14form['matches'])
flows = json.loads((s14 / 'flow-checks.json').read_text())
assert flows['careers']['subject'] == 'Careers enquiry'
assert flows['security']['subject'] == 'Security enquiry'
for field in ['Name','Email']:
    row = flows['empty'+field]
    assert row['focused'] == row['invalid'] == 'contact-'+field.lower()
    assert row['url'].endswith('/contact?topic=careers#contact-form')
assert flows['policy']['active'] == ['AI Usage Policy']
for width in [1440,390]:
    assert flows[f'carouselStart{width}']['disabled']
    assert flows[f'carouselEnd{width}']['disabled'] and flows[f'carouselEnd{width}']['lastVisible']
    assert len(flows[f'faqExpanded{width}']) == 6
    assert all(x['open'] and x['answerLength'] > 100 for x in flows[f'faqExpanded{width}'])
assert len(json.loads((s14 / 'reference/card-exports.json').read_text())) == 6
assert len(json.loads((s14 / 'capture-regions.json').read_text())) == 16
approval14 = json.loads((HERE / 'approvals/2026-12-28-pre-release-content.json').read_text())
assert approval14['answer'] == 'Use accurate pre-release copy and pages (Recommended)'
for name in ['website-build.log','wishlist-build.log']:
    assert 'Compiled successfully' in (s14 / name).read_text()
s15 = HERE / 'segments/15-consolidated-review'
review = json.loads((s15 / 'review.json').read_text())
assert review['mode'] == 'review_and_documentation_only' and not review['product_code_changed']
assert len(review['matrix']) == review['original_open_count'] == 37
assert len({x['id'] for x in review['matrix']}) == 37
assert sum(x['disposition'] == 'already_satisfied' for x in review['matrix']) == 15
remaining = {x['id'] for x in review['matrix'] if x['disposition'] != 'already_satisfied'}
assert len(remaining) == 22
assert remaining == {x['id'] for x in audit['findings'] if x['status'] == 'open'}
groups = review['groups']
assert len(groups) == 10 and sum(g['kind'] == 'approval' for g in groups) == 1
assert {f'WEB-{n:03}' for g in groups for n in g['ids']} == remaining
assert sum(len(g['ids']) for g in groups) == 22  # Each original item has one work owner.
for g in groups:
    assert f"- [ ] **{g['id']} — {g['title']}**" in checklist
    for evidence in g['evidence']:
        assert (s15 / evidence).is_file(), evidence
for file, outside_key in [('main-metrics.json','offscreenHeadings'),('wishlist-metrics.json','offscreen')]:
    observations = json.loads((s15 / file).read_text())
    assert [r['width'] for r in observations] == [1440,1024,768,390,320]
    assert all(r['documentWidth'] <= r['width'] and not r[outside_key] for r in observations)
preserved = json.loads((s15 / 'form-preservation.json').read_text())
assert preserved['source_and_shared_input_unchanged'] and not preserved['submission_performed']
assert all(x['all_previously_captured_field_and_button_properties_equal'] for x in preserved['matches'])
keyboard = json.loads((s15 / 'keyboard-navigation.json').read_text())
assert keyboard['url'].endswith('/#faq') and not keyboard['menuOpen']
assert 0 <= keyboard['targetTop'] < 100
assert keyboard['nextTab']['text'] == 'Let’s talk'
for file, count in [('site-boundary-tests.log',13),('app-link-tests.log',21)]:
    log = (s15 / file).read_text()
    assert f'# pass {count}' in log and '# fail 0' in log
assert all(x['source_and_assets_identical'] for x in json.loads((s15 / 'preview-source-check.json').read_text()))
assert len(review['release_gates']) == 4
for doc in [HERE / 'checklist.md', *HERE.glob('segments/*/index.html')]:
    text = doc.read_text()
    links = re.findall(r'\]\(([^)]+)\)', text) if doc.suffix == '.md' else re.findall(r'(?:src|href)="([^"]+)"', text)
    for link in links:
        if link.startswith(('https:', 'http:', '#')):
            continue
        assert (doc.parent / link.split('#')[0]).is_file(), (doc, link)
print('Verified S01–S15: all37 prior open findings reconciled;15 already satisfied;22 residual findings have one owner across9 fix/verification groups and1 approval; protected form at five widths;34 production-preview route tests; product/mobile source unchanged; no signing/deployment.')
