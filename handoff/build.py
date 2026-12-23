"""Build and verify the offline Chroma handoff kit with Python and Node.js."""
import base64
import html
import json
from pathlib import Path
import subprocess
import tempfile
from zipfile import ZipFile, ZIP_DEFLATED
import zlib
import check_docs

root = Path(__file__).resolve().parents[1]
here = root / 'handoff'

def read(name):
    return (here / name).read_text(encoding='utf-8')

def node(*args, cwd=root):
    subprocess.run(['node', *args], cwd=cwd, check=True)

def encoded(data):
    return base64.b64encode(data).decode('ascii')

def reference_files():
    # Only package reviewed files. Never collect app exports or local build artefacts.
    files = {}
    for path in read('references.txt').splitlines():
        f = root / path
        if not f.is_file() or f.resolve() != f or not f.is_relative_to(root):
            raise ValueError(path)
        files['Chroma/' + path] = f.read_bytes()
    return files

def main():
    check_docs.check(root, read("references.txt").splitlines())
    node('tokens/build.cjs','--check')
    files=reference_files()
    references={}
    for name, data in files.items():
        stream=zlib.compressobj(9,zlib.DEFLATED,-15)
        references[name]=dict(data=encoded(stream.compress(data)+stream.flush()),size=len(data),crc=zlib.crc32(data))
    using=(root/'integrations/web/chroma.mjs').read_text(encoding='utf-8').split('export function resolve')[0].replace('export function validate','function validate')
    fonts=''
    for family,weights in [('DMSans',[400,700]),('Fraunces',[700])]:
        for weight in weights:
            data=encoded(files[f'Chroma/assets/fonts/{family}-{weight}.ttf'])
            face='DM Sans' if family=='DMSans' else family
            fonts+=f"@font-face{{font-family:'{face}';font-weight:{weight};font-display:swap;src:url(data:font/ttf;base64,{data})}}\n"
    notices = ['LICENSE', 'LICENSING.md', 'LICENSING.de.md']
    licenses='\n\n'.join(files[f'Chroma/assets/fonts/{name}-OFL.txt'].decode() for name in ['DMSans','Fraunces'])
    def start(suffix):
        scope = files['Chroma/LICENSING'+suffix+'.md'].decode().split('\n\n', 1)[1]
        legal = '\n\n'.join([scope, files['Chroma/LICENSE'].decode(), licenses])
        # Strip repository language links from standalone project documents.
        templates = {k: read(k+suffix+'.md').split('\n\n', 1)[1]
                     for k in ['new', 'existing', 'acceptance']}
        payload = 'const references='+json.dumps(references)+'\nconst templates='+json.dumps(templates).replace('<','\\u003c')
        logic = 'const german='+json.dumps(bool(suffix))+'\n'+using+'\n'+read('pack.js')
        return (read('start'+suffix+'.html')
                .replace('href="start.', 'href="START.')
                .replace('LOGO','data:image/png;base64,'+encoded(files['Chroma/assets/brand/chroma-logo.png']))
                .replace('LICENSES',html.escape(legal)).replace('/* FONTS */',fonts)
                .replace('// LOGIC',logic).replace('// PAYLOAD',payload))
    with tempfile.TemporaryDirectory() as tmp:
        tmp=Path(tmp)
        kit=tmp/'kit'
        kit.mkdir()
        for suffix in ['', '.de']:
            (kit/('START'+suffix+'.html')).write_text(start(suffix),encoding='utf-8')
            guide = read('README'+suffix+'.md').replace('](../LICENSE', '](LICENSE').replace('](../LICENSING', '](LICENSING')
            (kit/('README'+suffix+'.md')).write_text(guide,encoding='utf-8')
        for name in notices:
            (kit/name).write_bytes(files['Chroma/'+name])
        (kit/'VERSION').write_bytes(files['Chroma/VERSION'])
        node('tokens/build.cjs','--check','--offline',kit/'Configurator.html')
        node('integrations/web/build.cjs',kit/'Preview.html')
        dest=tmp/'Chroma_Claude_Handoff.zip'
        with ZipFile(dest,'w',ZIP_DEFLATED,compresslevel=9) as z:
            for f in sorted(kit.iterdir()):
                z.write(f,'Chroma/'+f.name)
        with ZipFile(dest) as z:
            assert z.testzip() is None
            z.extractall(tmp/'readback')
        check=tmp/'readback'/'Chroma'
        for name in notices:
            assert (check/name).read_bytes() == (root/name).read_bytes()
        for suffix in ['', '.de']:
            for tool in ['START', 'Configurator', 'Preview']:
                page = html.unescape((check/(tool+suffix+'.html')).read_text(encoding='utf-8'))
                assert files['Chroma/LICENSE'].decode() in page
                assert files['Chroma/LICENSING'+suffix+'.md'].decode().split('\n\n', 1)[1] in page
                for font in (['DMSans','Fraunces'] if tool == 'START' else ['DMSans','Fraunces','IBMPlexSans','Inter']):
                    assert files[f'Chroma/assets/fonts/{font}-OFL.txt'].decode() in page
            node('handoff/check.cjs',check,tmp,suffix or "en")
            for kind in ['existing','new']:
                with ZipFile(tmp/(kind+suffix+'.zip')) as z:
                    assert z.testzip() is None
                    assert len(z.namelist())==len(files)+3
                    assert all(z.read(name)==data for name,data in files.items())
                    assert json.loads(z.read('chroma-project.json'))==json.loads((tmp/(kind+suffix+'.json')).read_bytes())
                    assert 'Review · Zürich to Milan' in z.read('BRIEF.md').decode()
                    z.extractall(tmp/(kind+suffix))
            extracted=tmp/('new'+suffix)/'Chroma'
            node('tokens/build.cjs','--check',cwd=extracted)
            node('preferences/test.cjs',check/('Configurator'+suffix+'.html'),cwd=extracted)
            node('integrations/web/test.mjs',check/('Preview'+suffix+'.html'),cwd=extracted)
        (root/dest.name).write_bytes(dest.read_bytes())
        print(dest.name, dest.stat().st_size, 'bytes;',len(files),'reference files verified per project.')
if __name__=='__main__':
    main()
