#!/usr/bin/env python3
"""Zero-dependency site checks: internal links, meta, XSS sinks, SW cache hash."""
import hashlib, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
errors = []
html_files = sorted(DOCS.glob("*.html"))
for f in html_files:
    text = f.read_text(encoding="utf-8")
    if "innerHTML" in text:
        errors.append(f"{f.name}: innerHTML sink found (must stay zero)")
    for attr in ("href", "src"):
        for url in re.findall(attr + r'="([^"]+)"', text):
            if url.startswith(("http://", "https://", "#", "mailto:", "data:")):
                continue
            target = (DOCS / url.split("#")[0].split("?")[0]).resolve()
            if url in ("./", "."):
                target = DOCS / "index.html"
            if not target.exists():
                errors.append(f"{f.name}: broken internal {attr} {url}")
    for needle in ('name="description"', 'property="og:title"', 'property="og:image"',
                   'name="twitter:card"', 'rel="canonical"'):
        if needle not in text and f.name != "franko.html":
            errors.append(f"{f.name}: missing {needle}")
# SW cache name must embed current asset hash (bump automation)
assets = ["index.html", "about.html", "privacy.html", "manifest.webmanifest",
          "icon.svg", "icon-dark.svg", "icon-192.png", "icon-512.png",
          "apple-touch-icon.png", "og-image.png"]
h = hashlib.sha256()
for name in assets:
    h.update((DOCS / name).read_bytes())
sw_text = (DOCS / "service-worker.js").read_text(encoding="utf-8")
h.update(re.sub(r'const CACHE_NAME = "[^"]+";', "", sw_text).encode())
expected = "arabic-franco-" + h.hexdigest()[:10]
sw = sw_text
m = re.search(r'CACHE_NAME = "([^"]+)"', sw)
if not m or m.group(1) != expected:
    errors.append(f"service-worker CACHE_NAME must be {expected} (assets changed; update it)")
if re.search(r"cache\.put\(\s*[\"']", sw) or re.search(r"cache\.put\([^)]*,[^)]*,", sw, re.S):
    errors.append("service-worker: cache.put must be cache.put(request, copy) only")
for name in re.findall(r'"\./([^"]+)"', sw):
    if name and not (DOCS / name).exists():
        errors.append(f"service-worker precaches missing file {name}")
if errors:
    print("\n".join(errors)); sys.exit(1)
print(f"OK: {len(html_files)} pages, links/meta/XSS/SW checks passed, cache {expected}")
