#!/usr/bin/env python3
"""Cache-busting for the static site (no build step).

Rewrites index.html so that the stylesheet, the entry script and EVERY module under js/ are requested
with ?v=<version>. Modules import each other with plain relative paths, so the versioning is done once,
through an import map: it maps each ./js/*.js URL to the same URL plus ?v=<version>. Browsers without
import-map support just ignore it and keep working (only without the cache busting).

Usage: scripts/bump-version.py [version]     (default: current UTC time, e.g. 202611282045)
Run it whenever js/ or css/ changes; the git pre-commit hook does it automatically.
"""
import json, re, sys, pathlib, datetime

root = pathlib.Path(__file__).resolve().parent.parent
index = root / 'index.html'
ver = sys.argv[1] if len(sys.argv) > 1 else datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d%H%M')

files = sorted(p.relative_to(root).as_posix() for p in (root / 'js').rglob('*.js'))
imap = {'imports': {f'./{f}': f'./{f}?v={ver}' for f in files}}
block = '<!-- importmap:start -->\n  <script type="importmap">\n' + json.dumps(imap, indent=2) + '\n  </script>\n  <!-- importmap:end -->'

html = index.read_text()
html, n1 = re.subn(r'<!-- importmap:start -->.*?<!-- importmap:end -->', lambda m: block, html, flags=re.S)
html, n2 = re.subn(r'(href="css/styles\.css)(\?v=[^"]*)?"', rf'\1?v={ver}"', html)
html, n3 = re.subn(r'(src="js/app\.js)(\?v=[^"]*)?"', rf'\1?v={ver}"', html)
if (n1, n2, n3) != (1, 1, 1):
    sys.exit(f'index.html markers not found (importmap={n1}, css={n2}, script={n3})')
index.write_text(html)
print(f'version {ver}: {len(files)} modules')
