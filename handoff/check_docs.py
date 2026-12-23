"""Check both languages, local links and scripts before packaging."""
from pathlib import Path
import json
import re
import subprocess
import xml.etree.ElementTree as ET


def check(root, paths):
    pages = set(paths)
    for path in ('README.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'handoff/README.md',
                 'handoff/start.html', 'handoff/new.md', 'handoff/existing.md'):
        pages.add(path)
        pages.add(path.replace('.', '.de.'))
    for name in sorted(pages):
        path = root / name
        if path.suffix == '.svg':
            ET.parse(path)
        if path.suffix == '.json':
            json.loads(path.read_text(encoding='utf-8'))
        if path.suffix not in {'.html', '.md'}:
            continue
        text = path.read_text(encoding='utf-8')
        de = path.stem.endswith('.de')
        other = path.stem.removesuffix('.de') + ('' if de else '.de') + path.suffix
        link = f'href="{other}"' if path.suffix == '.html' else f']({other})'
        if link not in text or str(path.with_name(other).relative_to(root)) not in pages:
            raise ValueError(f'{name} needs a link to {other} and both files in the manifest')
        if path.suffix == '.html':
            language = 'de-CH' if de else 'en'
            if f'<html lang="{language}"' not in text:
                raise ValueError(f'{name} must declare {language}')
            for script in re.findall(r'<script[^>]*>(.*?)</script>', text, re.S):
                subprocess.run(['node', '--input-type=module', '--check'],
                               input=script.encode(), check=True)
        for link in re.findall(r'(?:\]\(|(?:src|srcset|href)=")([^")]+)', text):
            if link.startswith(('https:', 'http:', '#', 'data:', '$')):
                continue
            if name.startswith('handoff/start.') and link in {'LOGO', 'Configurator.html', 'Preview.html',
                                                             'Configurator.de.html', 'Preview.de.html'}:
                continue
            if not (path.parent / link.split('#')[0]).exists():
                raise ValueError(f'{name} links to missing file {link}')
    print('English and German language links, scripts and local references verified.')
