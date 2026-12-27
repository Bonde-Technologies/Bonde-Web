"""Read-only checks for the initial segmented web audit and source/evidence boundaries."""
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
assert not subprocess.check_output(['git', 'diff', proof['baseline'], '--', 'src', 'public', 'next.config.ts', 'package.json', 'package-lock.json', 'AGENTS.md'], cwd=ROOT)
assert subprocess.check_output(['git', '-C', '../Bonde-Mobile', 'rev-parse', '--short=8', 'HEAD'], cwd=ROOT, text=True).strip() == proof['mobile_commit']
assert not subprocess.check_output(['git', '-C', '../Bonde-Mobile', 'status', '--porcelain'], cwd=ROOT)
audit = json.loads((HERE / 'audit.json').read_text())
assert len(audit['findings']) == 14
assert sum(x['kind'].startswith('confirmed_') for x in audit['findings']) == 10
assert all(x['status'] == 'open' for x in audit['findings'])
assert len(re.findall(r'^- \[ \] \*\*WEB-', (HERE / 'checklist.md').read_text(), re.M)) == 14
sizes = json.loads((HERE / 'segments/01-wishlist/responsive-metrics.json').read_text())
assert [r['width'] for r in sizes] == [320, 390, 768, 1024]
assert all(r['documentWidth'] <= r['width'] for r in sizes)
for doc in [HERE / 'checklist.md', HERE / 'segments/01-wishlist/index.html']:
    text = doc.read_text()
    links = re.findall(r'\]\(([^)]+)\)', text) if doc.suffix == '.md' else re.findall(r'(?:src|href)="([^"]+)"', text)
    for link in links:
        if link.startswith(('https:', 'http:', '#')):
            continue
        assert (doc.parent / link.split('#')[0]).is_file(), (doc, link)
print('Verified: 10 confirmed wishlist/boundary gaps, 3 design decisions and 1 responsive review; remaining web segments unreviewed, app source unchanged, mobile signing/deployment deferred.')
