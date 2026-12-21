// Run from any directory. Embed the catalogue for offline use without network requests.
const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'..')
const read=file=>fs.readFileSync(path.join(root,file),'utf8')
const json=file=>JSON.parse(read(file))
const inputs={
 tokens:json('foundations/tokens.json'),catalog:json('tokens/themes.json'),
 rules:json('tokens/components.json'),styleConfig:json('components/control-styles.json'),
 defaults:json('preferences/defaults.json')
}
const block=Object.entries(inputs).map(([k,v])=>'const '+k+'='+JSON.stringify(v).replaceAll('<','\\u003c')).join('\n')
const start='// BEGIN generated tokens',end='// END generated tokens'
const file='preferences/index.html',src=read(file)
const a=src.indexOf(start),b=src.indexOf(end)
if(a<0||b<=a)throw Error('Missing token markers')
const html=src.slice(0,a)+start+'\n'+block+'\n'+src.slice(b)
if(process.argv.includes('--check')){
 if(src!==html)throw Error('Run node tokens/build.cjs to refresh preferences/index.html')
}else fs.writeFileSync(path.join(root,file),html)
const target=process.argv.indexOf('--offline')
if(target>=0){
 const licenses=fs.readdirSync(path.join(root,'assets/fonts')).filter(f=>f.endsWith('-OFL.txt')).sort()
 const notices=licenses.map(f=>read('assets/fonts/'+f)).join('\n\n').replaceAll('&','&amp;').replaceAll('<','&lt;')
 const offline=html.replace(/\.\.\/(assets\/[\w./-]+\.(ttf|png))/g,(_,asset,ext)=>
  'data:'+(ext==='png'?'image/png':'font/ttf')+';base64,'+fs.readFileSync(path.join(root,asset)).toString('base64'))
  .replace('</main>',()=>'<details><summary>Schriftlizenzen</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+notices+'</pre></details>\n</main>')
 fs.writeFileSync(process.argv[target+1],offline)
}
