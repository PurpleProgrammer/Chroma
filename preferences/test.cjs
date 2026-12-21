// Run with node preferences/test.cjs. Exercises the real inline script with a small DOM substitute.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||__dirname+'/index.html','utf8')
const code=html.split('<script>')[1].split('</script>')[0]
let stored=null,block=false
const localStorage={getItem(){return stored},setItem(k,value){if(block)throw Error('disabled');stored=value}}
function launch(){
 const nodes={},os={matches:true,addEventListener(_,cb){this.change=cb}}
 const document={getElementById(id){return nodes[id]??={style:{setProperty(k,v){this[k]=v}},setAttribute(k,v){this[k]=v}}},querySelectorAll(){return []}}
 const context=vm.createContext({window:{matchMedia:()=>os},document,localStorage,assert,os})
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
assert.equal(cases,57)
assert.equal(normalize({...defaults,theme:'jade',variant:'fan'}).variant,'standard')
reset();change('variant','fan');change('shape','precise');change('fontProfile','plex');change('density','compact');change('theme','jade')
assert.equal(draft.variant,'standard')
assert.equal(draft.shape,'precise')
assert.equal(draft.fontProfile,'plex')
change('mode','dark');render()
$('compare').onclick();assert.equal($('screen').style['--bg'],themes[0].modes[1].bg)
assert.equal(draft.theme,'jade')
$('compare').onclick();assert.equal($('screen').style['--bg'],themes[1].modes[0].bg)
$('save').onclick();assert(!dirty())
reset();render();assert(dirty());discard();assert.equal(draft.theme,'jade')
`)
assert.equal(JSON.parse(stored).theme,'jade')
run=launch()
run("assert.equal(active.theme,'jade');assert.equal(active.density,'compact');change('theme','ember')")
block=true
run("assert(apply().includes('nicht möglich'));assert.equal(active.theme,'jade');assert(dirty())")
block=false
run("reset();apply()")
assert.equal(JSON.parse(stored).mode,'system')
stored='{invalid'
launch()("assert.equal(active.theme,'chroma-bloom');assert(startNote.length)")
stored='{"version":1,"theme":"invalid","variant":"fan","style":"petal"}'
launch()("assert.equal(active.variant,'standard');assert(!saved)")
console.log('57 appearance combinations, OS changes, preview, apply, rollback and storage recovery passed.')
const testProject=launch()
testProject(`
assert.equal(ordered.map(i=>themes[i].name).join(','),'Chroma Bloom,Ember,Jade,Monochrome,Nebula,Parchment')
assert.equal($('themes').innerHTML.match(/class="tag">[^<]+/g).map(x=>x.split('>')[1]).join(','),'Chroma Bloom,Ember,Jade,Monochrome,Nebula,Parchment')
for(const key of keys){
 change('theme',key)
 render()
 assert.equal(project().allowedThemes.join(','),key)
 assert.equal(project().showThemePicker,false)
 assert.equal(Object.keys(project().themeTokens).join(','),key)
 assert.equal(project().themeTokens[key].name,themes[keys.indexOf(key)].name)
 for(let mask=0;mask<64;mask++){
  const extras=keys.filter((_,i)=>mask&(1<<i))
  const config=buildProject(draft,extras)
  assert.equal(config.allowedThemes.length,new Set([key,...extras]).size)
  assert.equal(config.allowedThemes.join(','),Object.keys(config.themeTokens).join(','))
  assert.equal(config.showThemePicker,config.allowedThemes.length>1)
  assert(config.allowedThemes.includes(key))
 }
}
reset();change('variant','fan');render()
$('extra1').checked=true
assert.equal(project().themeTokens.jade.variant,'standard')
assert.equal(project().themeTokens['chroma-bloom'].variant,'fan')
change('theme','ember');render()
assert.equal(project().allowedThemes.join(','),'ember')
assert.equal(active.theme,'chroma-bloom')
assert.equal(project().theme,'ember')
`)
console.log('Alphabetical order and 384 project selections passed.')
