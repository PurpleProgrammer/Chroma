const fs=require('node:fs'),path=require('node:path')
const get=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
const output=process.argv[2]||'Preview.html'
const other=output.replace(/\.html$/i,'.de.html')
if(output===other)throw Error('Use an .html filename')
for(const lang of ['', '.de']){
  const app=get('demo'+lang+'.html')
   .replace('href="demo'+(lang?'':'.de')+'.html"', 'href="'+path.basename(lang?output:other)+'"')
   .replace('<link rel="stylesheet" href="./chroma.css">','')
   .replace('/* CHROMA_CSS */' ,()=>get('chroma.css'))
   .replace( "import {mount,validate} from './chroma.mjs'",()=>get('chroma.mjs'))
   .replace("await (await fetch('../../tokens/example.json')).json()",()=>JSON.stringify(JSON.parse(get('../../tokens/example.json'))).replaceAll('<','\\u003c'))
  const prefs=get('../../preferences/index.html')
  const fonts=prefs.match(/@font-face[^}]*}/g).join('\n').replaceAll('../assets/','../../assets/')
  const licenses=fs.readdirSync(path.join(__dirname,'../../assets/fonts')).filter(f=>f.endsWith('OFL.txt'))
  const scope=get('../../LICENSING'+lang+'.md').split('\n\n').slice(1).join('\n\n')
  const notices=[scope,get('../../LICENSE'),...licenses.map(f=>get('../../assets/fonts/'+f))]
   .join('\n\n').replaceAll('&','&amp;').replaceAll('<','&lt;')
  const html=app.replace('/* CHROMA_FONTS */',()=>fonts)
   .replace('<!-- LICENSES -->',()=>'<details><summary>'+(lang?'Lizenzen und Markenhinweise':'Licenses and brand notices')+'</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+notices+'</pre></details>')
   .replace(/\.\.\/\.\.\/(assets\/[\w./-]+\.(ttf|png))/g,(_,file,ext)=>
   'data:'+(ext==='png'?'image/png':'font/ttf')+';base64,'+fs.readFileSync(path.join(__dirname,'../..',file)).toString('base64'))
  fs.writeFileSync(lang?other:output,html)
}
