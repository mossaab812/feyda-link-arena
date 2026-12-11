#!/usr/bin/env python3
"""Regenerate the deployable index with embedded local images (stdlib only)."""
from pathlib import Path
import base64

root = Path(__file__).resolve().parent.parent
template = (root / 'tools' / 'index.template.html').read_text(encoding='utf-8')
for name, mime in [('logo-network-canva.svg', 'image/svg+xml'),
                   ('slide_logistics.jpg', 'image/jpeg'),
                   ('slide_freelance.jpg', 'image/jpeg'),
                   ('slide_collab.jpg', 'image/jpeg')]:
    asset = root / 'assets' / name
    needle = 'assets/' + name
    if not asset.is_file() or needle not in template:
        raise SystemExit(f'Missing asset or reference: {needle}')
    data = base64.b64encode(asset.read_bytes()).decode('ascii')
    template = template.replace(needle, 'data:' + mime + ';base64,' + data)
(root / 'index.html').write_text(template, encoding='utf-8')
print('Updated index.html with embedded images.')
