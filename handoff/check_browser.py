"""Exercise the actual offline language links with Chrome and ChromeDriver."""
import base64
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
import time
from urllib.request import Request, urlopen
from zipfile import ZipFile


def request(path, body=None, method='POST'):
    data = json.dumps(body).encode() if body is not None else None
    req = Request('http://127.0.0.1:9515' + path, data=data, method=method,
                  headers={'Content-Type': 'application/json'})
    with urlopen(req, timeout=20) as response:
        return json.load(response)['value']


def run(folder):
    for attempt in range(50):
        try:
            request('/status', method='GET')
            break
        except OSError:
            time.sleep(.1)
    options = {'args': ['--headless=new', '--disable-dev-shm-usage']}
    session = request('/session', {'capabilities': {'alwaysMatch': {
        'browserName': 'chrome', 'goog:chromeOptions': options}}})
    prefix = '/session/' + session['sessionId']
    shots = Path('language-previews')
    shots.mkdir(exist_ok=True)
    try:
        for width in [1280, 390]:
            request(prefix + '/goog/cdp/execute', {
                'cmd': 'Emulation.setDeviceMetricsOverride',
                'params': {'width': width, 'height': 960, 'deviceScaleFactor': 1, 'mobile': width < 500}})
            for page, selector, count in [('START', '#swatches i', 6),
                                          ('Configurator', '#themes .mini', 6),
                                          ('Preview', '#files .file', 3)]:
                request(prefix + '/url', {'url': (folder / (page+'.html')).as_uri()})
                for lang in ['en', 'de-CH', 'en']:
                    state = request(prefix+'/execute/sync', {'script': """
                        return [document.documentElement.lang,
                                document.querySelectorAll(arguments[0]).length,
                                document.querySelector('.chroma-language a').innerText,
                                document.documentElement.scrollWidth, innerWidth]
                    """, 'args': [selector]})
                    print(page, width, state, flush=True)
                    assert state[:3] == [lang, count, 'Deutsch' if lang == 'en' else 'English']
                    assert state[3] <= state[4] + 1
                    shot = shots / f'{page}-{width}-{lang}.png'
                    if not shot.exists():
                        shot.write_bytes(base64.b64decode(request(prefix+'/screenshot', method='GET')))
                    link = request(prefix+'/element', {'using': 'css selector', 'value': '.chroma-language a'})
                    request(prefix+'/element/'+next(iter(link.values()))+'/click', {})
    finally:
        request(prefix, method='DELETE')


if __name__ == '__main__':
    with TemporaryDirectory() as tmp:
        with ZipFile('Chroma_Claude_Handoff.zip') as archive:
            archive.extractall(tmp)
        driver = subprocess.Popen(['chromedriver', '--port=9515'])
        try:
            run(Path(tmp) / 'Chroma')
        finally:
            driver.terminate()
            driver.wait(timeout=10)
