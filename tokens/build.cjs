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
const target=process.argv.indexOf('--offline')
for(const lang of ['', '.de']){
  const file='preferences/index'+lang+'.html',src=read(file)
  const a=src.indexOf(start),b=src.indexOf(end)
  if(a<0||b<=a)throw Error('Missing token markers')
  const html=src.slice(0,a)+start+'\n'+block+'\n'+src.slice(b)
  if(process.argv.includes('--check')){
   if(src!==html)throw Error('Run node tokens/build.cjs to refresh preferences/index.html')
  }else fs.writeFileSync(path.join(root,file),html)
  if(target>=0){
   const output=process.argv[target+1]
   const other=output.replace(/\.html$/i,'.de.html')
   if(output===other)throw Error('Use an .html filename')
   const peer=path.basename(lang?output:other)
   const licenses=fs.readdirSync(path.join(root,'assets/fonts')).filter(f=>f.endsWith('-OFL.txt')).sort()
   const scope=read('LICENSING'+lang+'.md').split('\n\n').slice(1).join('\n\n')
   const notices=[scope,read('LICENSE'),...licenses.map(f=>read('assets/fonts/'+f))]
    .join('\n\n').replaceAll('&','&amp;').replaceAll('<','&lt;')
   const offline=html.replace('href="index'+(lang?'':'.de')+'.html"', 'href="'+peer+'"').replace(/\.\.\/(assets\/[\w./-]+\.(ttf|png))/g,(_,asset,ext)=>
    'data:'+(ext==='png'?'image/png':'font/ttf')+';base64,'+fs.readFileSync(path.join(root,asset)).toString('base64'))
    .replace('</main>',()=>'<details><summary>'+(lang?'Lizenzen und Markenhinweise':'Licenses and brand notices')+'</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+notices+'</pre></details>\n</main>')
   fs.writeFileSync(lang?other:output,offline)
  }
}

// All component demos and comparisons read the same ordered offline palette.
const themes=Object.entries(inputs.catalog).map(([id,{name,title,ui,radius,panel,colors}])=>
  ({id,name,title,ui,radius,panel,modes:[colors.dark,colors.light]}))
const pages=['themes/compare',...['controls','feedback','fields','library','navigation'].map(n=>'components/'+n)]
for(const page of pages)for(const lang of ['', '.de']){
  const file=page+lang+'.html', src=read(file)
  const pattern=/^const themes=\[(?:\]|[\s\S]*?^\])/m
  if(!pattern.test(src))throw Error('Missing themes in '+file)
  const html=src.replace(pattern,'const themes='+JSON.stringify(themes,null,2))
  if(process.argv.includes('--check')){
    if(src!==html)throw Error('Refresh '+file+' with node tokens/build.cjs')
  }else fs.writeFileSync(path.join(root,file),html)
}
