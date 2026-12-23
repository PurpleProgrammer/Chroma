"""Check English reference pages and local links before building the offline kit."""
from pathlib import Path
import json
import re
import subprocess
import xml.etree.ElementTree as ET


def check(root, paths):
    pages = set(paths) | {'README.md', 'CHANGELOG.md', 'handoff/README.md',
                          'handoff/start.html', 'handoff/new.md', 'handoff/existing.md'}
    for name in sorted(pages):
        path = root / name
        if path.suffix == '.svg':
            ET.parse(path)
        if path.suffix == '.json':
            json.loads(path.read_text(encoding='utf-8'))
        if path.suffix not in {'.html', '.md'}:
            continue
        text = path.read_text(encoding='utf-8')
        if path.suffix == '.html':
            if '<html lang="en"' not in text:
                raise ValueError(f'{name} must declare English as its default language')
            for script in re.findall(r'<script[^>]*>(.*?)</script>', text, re.S):
                subprocess.run(['node', '--input-type=module', '--check'],
                               input=script.encode(), check=True)
        for link in re.findall(r'(?:\]\(|(?:src|srcset|href)=")([^")]+)', text):
            if link.startswith(('https:', 'http:', '#', 'data:', '$')):
                continue
            if name == 'handoff/start.html' and link in {'LOGO', 'Configurator.html', 'Preview.html'}:
                continue
            if not (path.parent / link.split('#')[0]).exists():
                raise ValueError(f'{name} links to missing file {link}')
    print('English page declarations, scripts and local reference links verified.')
