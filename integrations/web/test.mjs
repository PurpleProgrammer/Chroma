import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {validate,resolve,mount} from './chroma.mjs'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
const sample=JSON.parse(read('../../tokens/example.json'))
const html=read('../../preferences/index.html')
const nodes={}
const document={getElementById(id){return nodes[id]??={dataset:{},replaceChildren(){},value:'',style:{setProperty(){}},setAttribute(){}}},createElement(){return {style:{},append(){},setAttribute(){}}},querySelectorAll(){return []}}
const context=vm.createContext({Option:class{},document,window:{matchMedia:()=>({matches:false,addEventListener(){}})}})
vm.runInContext(html.split('<script>')[1].split('</script>')[0],context)
const all=vm.runInContext(`keys.flatMap(theme=>Object.keys(labels).flatMap(style=>
  (hasFan({theme,style})?['standard','fan']:['standard']).flatMap(variant=>
    Object.keys(modes).map(mode=>buildProject({...defaults,theme,style,mode,variant})))))`,context)
assert.equal(all.length,84)
for(const p of all){
  for(const dark of [true,false]){
    const state=resolve(p,{theme:'retired'},{dark,touch:true,reduced:true})
    assert.equal(state.theme,p.theme)
    assert.equal(state.scheme,p.mode==='system'?(dark?'dark':'light'):p.mode)
    assert.equal(state.vars.canvas,p.themeTokens[p.theme].colors[state.scheme].bg)
    assert.equal(state.vars.target,'48px')
    assert.equal(state.vars.sliderOutline,p.theme==='jade'&&state.scheme==='light'?'inset 0 0 0 1px #0F3B2E':'none')
    assert.equal(state.vars.panelTime,'0ms')
    assert.equal(p.showThemePicker,false)
    assert.equal(state.variant,p.variant)
  }
}
for(const change of [
 p=>p.allowedThemes.push('jade'),p=>p.showThemePicker=false,p=>p.theme='ember',
 p=>p.themeTokens.jade.variant='fan',p=>p.themeTokens.jade.roles.dark.canvas='red',
 p=>delete p.themeTokens.jade.components.controls,p=>p.version=0,
 p=>p.themeTokens.jade.radius.panel=-1,p=>p.themeTokens.jade.typography.ui='url(test)'
]){
 const p=structuredClone(sample);change(p);assert.throws(()=>validate(p))
}
const attrs=new Map(),css=new Map([['--ch-text','old']]),queries=[]
const root={style:{getPropertyValue:k=>css.get(k)||'',getPropertyPriority:()=>'',setProperty:(k,v)=>css.set(k,v),removeProperty:k=>css.delete(k)},
 getAttribute:k=>attrs.get(k)??null,setAttribute:(k,v)=>attrs.set(k,v),removeAttribute:k=>attrs.delete(k)}
const media=()=>{const m={matches:false,addEventListener(k,f){this.fn=f},removeEventListener(){this.fn=null}};queries.push(m);return m}
const app=mount(root,sample,{media})
assert.equal(app.choices.length,2)
assert.equal(app.current.variant,'fan')
assert.match(css.get('--ch-track'),/^linear-gradient/)
app.select({theme:'jade'})
assert.equal(css.get('--ch-track'),'#C2A15A')
assert.equal(app.current.variant,'standard')
queries[0].matches=true;queries[0].fn()
assert.equal(app.current.scheme,'dark')
app.select({mode:'light'});queries[0].fn()
assert.equal(app.current.scheme,'light')
assert.equal(app.select({theme:'ember'}).theme,'chroma-bloom')
app.dispose()
assert.equal(attrs.size,0);assert.deepEqual([...css],[['--ch-text','old']])
assert(queries.every(q=>!q.fn))
console.log('168 mode cases, invalid exports, live theme switching and disposal passed')
if(process.argv[2]){
 const output=readFileSync(process.argv[2],'utf8')
 const code=output.split('<script type="module">')[1].split('</script>')[0]
 assert(!code.includes('fetch('))
 assert.equal(output.split('base64,').length-1,8)
 const els={scope:root}
 const sandbox={document:{getElementById(id){return els[id]??={replaceChildren(){},focus(){}}}},
  window:{matchMedia:media},Option:class{}}
 vm.runInNewContext(code.replaceAll('export function','function'),sandbox)
 assert.equal(els.picker.hidden,false)
 els.apply.onclick()
 assert(els.files.innerHTML.includes('✓'))
 els.theme.onchange({target:{value:'jade'}})
 assert.equal(els.theme.value,'jade')
 assert(els.files.innerHTML.includes('✓'))
 const upload=async text=>els.file.onchange({target:{files:[{size:text.length,text:async()=>text}]}})
 const jade=all.find(p=>p.theme==='jade')
 await upload(JSON.stringify(jade))
 assert.equal(els.picker.hidden,true)
 await upload('{bad')
 assert(els.error.textContent.includes(process.argv[2].endsWith('.de.html')?'Ungültige':'Invalid'))
 assert.equal(els.theme.value,'jade')
 els.example.onclick()
 assert.equal(els.theme.value,'chroma-bloom')
 console.log('Standalone import, fallback, selection and retained state passed')
}
const custom=vm.runInContext(`(()=>{
 const p=buildProject(defaults,keys)
 listX=['text','border','background','icon'].map(usage=>({...seedX(),usage,key:usage+'Role'}))
 if(bundleX(p).length)throw Error('auto contrast')
 listX=[seedX()]
 return p
})()`,context)
const previousCSS=new Map(css)
const live=mount(root,custom,{media})
for(const theme of custom.allowedThemes)for(const mode of ['dark','light']){
 const state=live.select({theme,mode})
 for(const [id,item] of Object.entries(custom.appColors)){
  const expected=item.values[theme][mode]
  for(const k of ['normal','selected']){
   assert.equal(state.appColors[id][k],expected[k])
   assert.equal(css.get('--ch-app-'+item.usage+'-role-'+k),expected[k])
  }
 }
}
live.dispose()
assert.deepEqual(css,previousCSS)
delete custom.appColors.textRole.values.jade.light.selected
assert.throws(()=>validate(custom))
console.log('App colours passed for all nine themes, both modes, both states and four uses')

// Old apps keep their own exported tokens. The picker must not alias their IDs.
for (const id of ['ember','nebula']) {
  assert(!all.some(p=>p.theme===id))
  const legacy=structuredClone(all.find(p=>p.theme==='helios'))
  legacy.theme=id
  legacy.allowedThemes=[id]
  legacy.themeTokens={[id]:legacy.themeTokens.helios}
  validate(legacy)
  assert.equal(resolve(legacy,{theme:'byzanz'},{dark:true}).theme,id)
}
