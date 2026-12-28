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
assert not any(x['status'] == 'open' for x in audit['findings'])
assert {x['id'] for x in audit['findings'] if x['status'] == 'approved_exception'} == {'WEB-007', 'WEB-008', 'WEB-009', 'WEB-013'}
checklist = (HERE / 'checklist.md').read_text()
assert len(re.findall(r'^- \[ \] \*\*WEB-', checklist, re.M)) == 0
assert len(re.findall(r'^- \[x\] \*\*WEB-', checklist, re.M)) == 63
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
    f'WEB-{n:03}' for n in range(1,64) if n not in [7,8,9,13]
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
# S15 is the unchanged historical review; S16 closes its residual work.
assert remaining == set(json.loads((HERE / 'segments/16-final-website-fix/implementation.json').read_text())['closed_ids'])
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
s16 = HERE / 'segments/16-final-website-fix'
finish = json.loads((s16 / 'implementation.json').read_text())
assert finish['baseline_commit'] == '5acc340'
assert len(finish['groups']) == 10 and len(finish['closed_ids']) == 22
assert sum(g['status'] == 'implemented_verified_locally' for g in finish['groups']) == 9
assert sum(g['status'] == 'user_approved' for g in finish['groups']) == 1
for g in finish['groups']:
    assert f"- [x] **{g['id']} — {g['title']}**" in checklist
for name in ['main-metrics.json','wishlist-metrics.json']:
    rows = json.loads((s16 / name).read_text())
    assert len(rows) == 8
    assert all(r['documentWidth'] <= r['width'] and not r['offscreen'] for r in rows)
    if name == 'main-metrics.json':
        assert all(all(i['loaded'] for i in r['images']) for r in rows)
        assert all(r['arrowsVisible'] == (r['width'] >= 768) for r in rows)
        assert all(r['lastAiDivider'] == '1px' for r in rows)
pages16 = json.loads((s16 / 'page-metrics.json').read_text())
assert len(pages16) == 50 and all(r['documentWidth'] <= r['width'] and not r['offscreen'] for r in pages16)
form16 = json.loads((s16 / 'form-preservation.json').read_text())
assert form16['source_and_shared_input_unchanged'] and not form16['api_contract_changed']
assert all(r['all_captured_field_and_button_properties_equal'] for r in form16['matches'])
flows16 = json.loads((s16 / 'flow-checks.json').read_text())
assert flows16['menuOpened'] == 'true'
assert flows16['escape'] == {'expanded':'false','focus':'Open menu'}
assert flows16['faq'] == {'expanded':2,'hash':'#faq','menuOpen':False}
assert flows16['cardHome'] == 0
assert flows16['cardEnd']['left'] == flows16['cardEnd']['max'] and flows16['cardEnd']['lastLoaded']
footer_approval = json.loads((HERE / 'approvals/2026-12-28-final-website-footer.json').read_text())
assert footer_approval['approved_ids'] == ['WEB-012']
for name in ['website-build.log','wishlist-build.log']:
    assert 'Compiled successfully' in (s16 / name).read_text()
for file, count in [('site-boundary-tests.log',13),('app-link-tests.log',21)]:
    log = (s16 / file).read_text()
    assert f'# pass {count}' in log and '# fail 0' in log
for doc in [HERE / 'checklist.md', *HERE.glob('segments/*/index.html')]:
    text = doc.read_text()
    links = re.findall(r'\]\(([^)]+)\)', text) if doc.suffix == '.md' else re.findall(r'(?:src|href)="([^"]+)"', text)
    for link in links:
        if link.startswith(('https:', 'http:', '#')):
            continue
        assert (doc.parent / link.split('#')[0]).is_file(), (doc, link)
s17 = HERE / 'segments/17-final-visual-release-review'
final_review = json.loads((s17 / 'review.json').read_text())
assert final_review['product_code_changed'] is False
assert {r['id'] for r in final_review['residuals']} == {'WEB-021','WEB-035','WEB-045'}
assert len(final_review['reviewed_sections']) == 8
assert all(r['same_pixels_as_retained_reference'] for r in json.loads((s17 / 'reference-pixel-checks.json').read_text()))
for r in json.loads((s17 / 'main-final-metrics.json').read_text()):
    assert r['documentWidth'] <= r['width'] and not r['offscreen']
    assert all(i['loaded'] for i in r['images'])
assert all(r['all_captured_field_and_button_properties_equal_to_live'] for r in json.loads((s17 / 'form-preservation.json').read_text())['matches'])
release = json.loads((s17 / 'deployment-blockers.json').read_text())
assert len(release['blockers']) == 5 and release['remote_mutations'] is False
assert release['github']['VERCEL_AUTO_DEPLOY'] == 'false'
assert release['hosted_reads']['project_inspect'] == 'forbidden'
assert release['deployment'] == release['signing'] == 'deferred'
assert len([f for f in audit['findings'] if f['status'] == 'resolved_locally']) == 59
s18 = HERE / 'segments/18-final-visual-fix'
finish18 = json.loads((s18 / 'implementation.json').read_text())
assert set(finish18['closed_ids']) == {'WEB-021','WEB-035','WEB-045'}
assert finish18['deployment'] == 'not_performed' and finish18['signing'] == 'deferred'
main18 = json.loads((s18 / 'main-metrics.json').read_text())
wish18 = json.loads((s18 / 'wishlist-metrics.json').read_text())
assert len(main18) == 14 and len(wish18) == 8
assert all(r['documentWidth'] <= r['width'] and not r['offscreen'] for r in main18 + wish18)
assert all(all(i['loaded'] for i in r['images']) for r in main18)
form18 = json.loads((s18 / 'form-preservation.json').read_text())
assert form18['source_and_shared_input_unchanged'] and not form18['valid_submission_performed']
assert len(form18['matches']) == 5 and all(r['all_captured_field_and_button_properties_equal'] for r in form18['matches'])
flows18 = json.loads((s18 / 'flow-checks.json').read_text())
assert flows18['menuOpened'] == 'true' and flows18['escape'] == {'expanded':'false','focus':'Open menu'}
assert flows18['faqOpenCountAfterEnter'] == 2
for name in ['website-build.log','wishlist-build.log']:
    assert 'Compiled successfully' in (s18 / name).read_text()
for name,count in [('site-boundary-tests.log',13),('app-link-tests.log',21)]:
    log = (s18 / name).read_text(); assert f'# pass {count}' in log and '# fail 0' in log
assert hashlib.sha256((ROOT / 'public/design/hero-background-desktop.png').read_bytes()).hexdigest() == finish18['figma']['export_sha256']
s19 = HERE / 'segments/19-hosting-readiness'
integration = json.loads((s19 / 'readiness.json').read_text())
assert integration['visuals'] == 'user_approved'
assert integration['hosting_strategy'] == 'existing_build_time_environment_switch'
assert integration['separate_main_project_or_origin_required_for_this_merge'] is False
assert integration['product_code_changed'] is False and integration['deployment'] == 'not_performed'
assert integration['github_preflight']['VERCEL_AUTO_DEPLOY'] == 'false'
assert not (ROOT / 'deployment/hosting-targets.json').exists()
approval19 = json.loads((HERE / 'approvals/2026-12-28-final-visuals-and-release-strategy.json').read_text())
assert approval19['approved_visual_commit'].startswith('2da535f') and approval19['deployment'] == 'deferred'
assert integration['ci_exception']['local_validation']['total_tests'] == 50
for name,count in [('env-tests.log',16),('site-boundary-tests.log',13),('app-link-tests.log',21)]:
    log = (s19 / name).read_text(); assert f'# pass {count}' in log and '# fail 0' in log
for name in ['website-build.log','wishlist-build.log']:
    assert 'Compiled successfully' in (s19 / name).read_text()
assert approval19['ci_exception'] == 'github actions is suspended for now, so we are bypassing it'
print('Verified S01–S19: approved visuals, unchanged environment switch/form/mobile; both fresh local builds and50 tests passed. Explicit user Actions exception permits staging/main integration; signing/deployment remain deferred.')
