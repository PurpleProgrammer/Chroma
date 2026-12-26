// Run with node preferences/test.cjs. Exercises the real inline script with a small DOM substitute.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||__dirname+'/index.html','utf8')
const code=html.split('<script>')[1].split('</script>')[0]
let stored=null,block=false
const localStorage={getItem(){return stored},setItem(k,value){if(block)throw Error('disabled');stored=value}}
function launch(){
 const nodes={},os={matches:true,addEventListener(_,cb){this.change=cb}}
 const document={getElementById(id){return nodes[id]??={value:"",dataset:{},replaceChildren(){},style:{setProperty(k,v){this[k]=v}},setAttribute(k,v){this[k]=v}}},createElement(){return {style:{},append(){},setAttribute(){}}},querySelectorAll(){return []}}
 const context=vm.createContext({Option:class{},window:{matchMedia:()=>os},document,localStorage,assert,os})
 vm.runInContext(code,context)
 return text=>vm.runInContext(text,context)
}
let run=launch()
run(`
assert.equal(resolved(active),'dark')
os.matches=false;os.change();assert.equal(resolved(active),'light')
let cases=0
for(const theme of keys)for(const mode of Object.keys(modes))for(const style of Object.keys(labels)){
 for(const variant of theme==='chroma-bloom'&&style==='petal'?['standard','fan']:['standard']){
  draft=normalize({...defaults,theme,mode,style,variant})
  render()
  assert.equal($('fanRow').hidden,!hasFan(draft))
  assert.equal($('screen').className.includes('exclusive'),variant==='fan')
  assert.equal($('screen').style['--bg'],themes[keys.indexOf(theme)].modes[mode==='dark'?0:1].bg)
  assert(!$('art').innerHTML.includes('undefined'))
  cases++
 }
}
assert.equal(cases,84)
assert.equal(normalize({...defaults,theme:'jade',variant:'fan'}).variant,'standard')
reset();change('variant','fan');change('shape','precise');change('fontProfile','plex');change('density','compact');change('theme','jade')
assert.equal(draft.variant,'standard')
assert.equal(draft.shape,'precise')
assert.equal(draft.fontProfile,'plex')
change('mode','dark');render()
$('compare').onclick();assert.equal($('screen').style['--bg'],themes[keys.indexOf('chroma-bloom')].modes[1].bg)
assert.equal(draft.theme,'jade')
$('compare').onclick();assert.equal($('screen').style['--bg'],themes[keys.indexOf('jade')].modes[0].bg)
$('save').onclick();assert(!dirty())
reset();render();assert(dirty());discard();assert.equal(draft.theme,'jade')
`)
assert.equal(JSON.parse(stored).theme,'jade')
run=launch()
run("assert.equal(active.theme,'jade');assert.equal(active.density,'compact');change('theme','helios')")
block=true
const storageError=html.includes('<html lang="de-CH"')?'nicht möglich':'Unable to save'
run(`assert(apply().includes('${storageError}'));assert.equal(active.theme,'jade');assert(dirty())`)
block=false
run("reset();apply()")
assert.equal(JSON.parse(stored).mode,'system')
stored='{invalid'
launch()("assert.equal(active.theme,'chroma-bloom');assert(startNote.length)")
stored='{"version":1,"theme":"invalid","variant":"fan","style":"petal"}'
launch()("assert.equal(active.variant,'standard');assert(!saved)")
console.log('84 appearance combinations, OS changes, preview, apply, rollback and storage recovery passed.')
const testProject=launch()
testProject(`
assert.equal(ordered.map(i=>themes[i].name).join(','),'Aurum,Bordeaux,Byzanz,Chroma Bloom,Helios,Jade,Monochrome,Orbis,Parchment')
assert.equal($('themes').innerHTML.match(/class="tag">[^<]+/g).map(x=>x.split('>')[1]).join(','),'Aurum,Bordeaux,Byzanz,Chroma Bloom,Helios,Jade,Monochrome,Orbis,Parchment')
for(const key of keys){
 change('theme',key)
 render()
 assert.equal(project().allowedThemes.join(','),key)
 assert.equal(project().showThemePicker,false)
 assert.equal(Object.keys(project().themeTokens).join(','),key)
 assert.equal(project().themeTokens[key].name,themes[keys.indexOf(key)].name)
 for(let mask=0;mask<2**keys.length;mask++){
  const extras=keys.filter((_,i)=>mask&(1<<i))
  const config=buildProject(draft,extras)
  for(const id of config.allowedThemes){
   const entry=config.themeTokens[id]
   for(const mode of ['light','dark']){
    assert.deepEqual(entry.colors[mode],catalog[id].colors[mode])
    assert.equal(entry.roles[mode].canvas,entry.colors[mode].bg)
   }
  }
  assert.equal(config.allowedThemes.length,new Set([key,...extras]).size)
  assert.equal(config.allowedThemes.join(','),Object.keys(config.themeTokens).join(','))
  assert.equal(config.showThemePicker,config.allowedThemes.length>1)
  assert(config.allowedThemes.includes(key))
 }
}
reset();change('variant','fan');render()
$('extra'+keys.indexOf('jade')).checked=true
assert.equal(project().themeTokens.jade.variant,'standard')
assert.equal(project().themeTokens['chroma-bloom'].variant,'fan')
change('theme','helios');render()
assert.equal(project().allowedThemes.join(','),'helios')
assert.equal(active.theme,'chroma-bloom')
assert.equal(project().theme,'helios')
`)
console.log('Alphabetical order and 4608 project selections passed.')
const tokenTest=launch()
tokenTest(`
function luminance(hex){
 const c=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4)
 return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]+0.05
}
function ratio(a,b){const x=luminance(a),y=luminance(b);return Math.max(x,y)/Math.min(x,y)}
let count=0
for(const theme of keys)for(const style of Object.keys(labels))for(const variant of hasFan({theme,style})?['standard','fan']:['standard']){
 for(const shape of ['theme',...Object.keys(tokens.shape)])for(const density of Object.keys(tokens.density))for(const fontProfile of ['theme',...Object.keys(tokens.fontProfiles)]){
  const config=buildProject({...defaults,theme,style,variant,shape,density,fontProfile})
  const result=config.themeTokens[theme],c=result.components
  assert.equal(Object.keys(config.themeTokens).length,1)
  for(const other of keys)if(other!==theme)assert(!JSON.stringify(config).includes('"'+other+'"'))
  assert.equal(config.spacing.pad,tokens.density[density].pad)
  assert.equal(result.radius.control,shape==='theme'?catalog[theme].radius:tokens.shape[shape].control)
  assert.equal(result.typography.heading,fontProfile==='theme'?catalog[theme].title:tokens.fontProfiles[fontProfile].heading)
  assert.equal(!!c.gradient,variant==='fan')
  assert.equal(!!c.fields.accents,theme==='chroma-bloom')
  assert.equal(c.feedback.loader.shape,variant==='fan'?'fan':({clear:'ring',studio:'equalizer',petal:'flower'})[style])
  for(const part of ['controls','fields','navigation','feedback','collections'])assert(c[part])
  for(const mode of ['dark','light']){
   const r=result.roles[mode]
   for(const role of tokens.colorRoles)assert(/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(r[role]),role)
   for(const [fg,bg] of [['text','canvas'],['muted','panel'],['onPrimary','primary'],['onSelection','selection']])assert(ratio(r[fg],r[bg])>=tokens.contrast.text,theme+' '+mode+' '+fg)
   assert.equal(r.sliderFill,theme==='jade'&&mode==='light'?r.secondary:r.primary)
   const focus=c.collections.pagination.currentFocus
   assert.deepEqual(focus,{color:'onPrimary',width:2,offset:-2})
   assert(ratio(r[focus.color],r.primary)>=tokens.contrast.focus)
   assert(ratio(r.onSelection,r.hover)>=tokens.contrast.focus)
   const edge=c.fields.slider.fillOutline?.[mode]
   if(theme==='jade'&&mode==='light'){
    assert.deepEqual(edge,{color:'primary',width:1})
    assert.equal(r.sliderFill,'#C2A15A')
    assert.equal(r[edge.color],'#0F3B2E')
    for(const bg of [r.canvas,r.panel,r.sliderFill,result.colors.light.border])
     assert(ratio(r[edge.color],bg)>=tokens.contrast.control)
   }else assert.equal(edge,undefined)
   count++
  }
 }
}
const pair=buildProject({...defaults,variant:'fan'},['jade'])
assert.equal(pair.themeTokens.jade.components.feedback.loader.shape,'flower')
assert.equal(pair.themeTokens['chroma-bloom'].components.feedback.loader.shape,'fan')
for(const id of ['aurum','byzanz','helios','orbis']){
 const p=catalog[id].colors.light
 assert(ratio(p.textAccent,p.bg)>=4.5,id)
}
assert.equal(catalog.orbis.colors.dark.accent,'#FF8A24')
assert.equal(catalog.orbis.colors.light.accent,'#FF8A24')
assert.equal(catalog.bordeaux.colors.light.accent,'#8C2119')
const orbis=buildProject({...defaults,theme:'orbis'},[]).themeTokens.orbis
assert.equal(orbis.roles.light.canvas,'#CBA8FF')
assert.equal(orbis.colors.light.end,'#E8DBFF')
assert.equal(orbis.roles.light.panel,'#F4EEFF')
assert.equal(orbis.roles.light.primary,'#FF8A24')
assert.equal(count,2688)
`)
console.log('2688 resolved token combinations including focus and Jade slider contrast passed.')
const example=tokenTest("buildProject({...defaults,variant:'fan'},['jade'],'MiiM')")
const examplePath=__dirname+'/../tokens/example.json'
if(process.env.CHROMA_UPDATE_EXAMPLE==='1')fs.writeFileSync(examplePath,JSON.stringify(example,null,2)+'\n')
assert.deepEqual(JSON.parse(JSON.stringify(example)),JSON.parse(fs.readFileSync(examplePath,'utf8')))
run(`
listX=[]
const plain=project()
bundleX(plain)
assert(!('appColors' in plain))
listX=[seedX(),seedX()]
assert(bundleX(project()).length)
listX=[{...seedX(),mode:'manual',overrides:{'monochrome/dark/selected':'#484848'}}]
const mono=()=>buildProject({...defaults,theme:'monochrome',style:'clear'})
assert(bundleX(mono()).length)
listX[0].mode='auto'
const auto=mono()
assert.equal(bundleX(auto).length,0)
const pair=auto.appColors.changedText.values.monochrome.dark
assert.equal(pair.normal,'#FF903D')
assert(ratioX(pair.selected,'#484848')>=4.5)
`)

// Check the two component references delivered in the offline kit as well as the tokens.
const component=name=>fs.readFileSync(__dirname+'/../components/'+name+'.html','utf8')
const library=component('library')
assert(library.includes('.pager button[aria-current="page"]:focus-visible{outline:2px solid currentColor;outline-offset:-2px}'))
const fields=component('fields')
const track=fields.split('[data-theme="jade"][data-mode="1"] .range input[type=range]{')[1].split('}')[0]
assert.equal(track.match(/var\(--pct\) 100% no-repeat/g)?.length,2)
assert(track.includes('var(--alt) 1px calc(100% - 1px)'))
