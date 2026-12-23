// Run with the unpacked package directory and a temporary destination.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const [dir,dest,locale]=process.argv.slice(2)
const de=locale==='.de'
const suffix=de?'.de':''
const view=name=>name+suffix+'.html'
const read=f=>fs.readFileSync(path.join(dir,f),'utf8')
const kindInput={value:'existing'}
const nodes={},document={
 getElementById(id){return nodes[id]??={dataset:{},replaceChildren(){},value:'',style:{setProperty(){}},setAttribute(){}}},
 querySelectorAll(q){return q==='[name=kind]'?[kindInput]:[]},querySelector(){return kindInput},createElement(){return {style:{},append(){},setAttribute(){}}}
}
const matchMedia=()=>({matches:false,addEventListener(){}})
const env={document,window:{matchMedia},matchMedia,atob,Blob,TextEncoder}
const page=(name,extra={})=>{
 const context=vm.createContext({Option:class{},...env,...extra})
 const script=read(name).split('<script>')[1].split('</script>')[0]
 vm.runInContext(script,context)
 return code=>vm.runInContext(code,context)
}
async function run(){
 const config=page(view('Configurator'))
 const start=page(view('START'))
 for (const name of ['START','Preview','Configurator']){
   const html=read(view(name))
   assert(html.includes(de?'<html lang="de-CH"':'<html lang="en"'))
   assert(html.includes('href="'+name+(de?'':'.de')+'.html"'))
   if(name!=='START')assert(read(view('START')).includes('href="'+view(name)+'"'))
 }
 assert(read(view('Configurator')).includes(de?'Vorschau als JSON herunterladen':'Download preview as JSON'))
 const wait=de?'warte vor der vollständigen Umsetzung':'wait for my decision before implementation'
 assert(nodes.download.disabled)
 for(const kind of ['existing','new']){
  const sample=config(kind==='existing'?
    "($('exampleX').onclick(),(()=>{const p=project();bundleX(p);return p})())":
    "buildProject({...defaults,variant:'fan'},['jade'],'New app')")
  kindInput.value=kind
  nodes.approved.checked=true
  const data=JSON.stringify(sample)
  await nodes.profile.onchange({target:{files:[{size:data.length,text:async()=>data}]}})
  assert(!nodes.download.disabled)
  assert.equal(nodes.approved.checked,false)
  nodes.brief.value='Review · Zürich to Milan'
  nodes.brief.oninput()
  assert(nodes.text.textContent.includes(wait))
  nodes.approved.checked=true
  nodes.approved.onchange()
  const direct=start("prepare(current,kind(),el('brief').value,true)")
  assert.equal(nodes.text.textContent,direct.text)
  assert.match(direct.text,de?/Setze den Auftrag direkt um/:/Proceed with implementation/)
  assert(!direct.text.includes(wait))
  assert.match(direct.files['ACCEPTANCE.md'],de?/## Abschlussbericht/:/## Final report/)
  assert.match(direct.files['ACCEPTANCE.md'],/Drag-and-drop/)
  assert.deepEqual(JSON.parse(direct.files['chroma-project.json']),JSON.parse(data))
  kindInput.onchange()
  assert.equal(nodes.approved.checked,false)
  const pack=start("prepare(current,'"+kind+"','Review · Zürich to Milan')")
  assert.equal(nodes.text.textContent,pack.text)
  assert(pack.text.includes(de?'Chroma/CLAUDE.de.md':'Chroma/CLAUDE.md'))
  assert(pack.text.startsWith('# '))
  assert.equal(pack.files['BRIEF.md'],pack.text)
  assert.match(pack.text,de?/## Vorgehen/:/## Workflow/)
  if(kind==='existing')assert.match(pack.text,de?/App-Farben · changedText/:/App colors · changedText/)
  assert.match(pack.filename,/^Chroma_[A-Za-z0-9_-]+\.zip$/)
  assert(pack.text.includes('Review · Zürich to Milan'))
  assert(pack.text.includes(kind==='existing'?(de?'Bestehende App':'Existing app'):(de?'Neue App':'New app')))
  const bytes=await start("archive(prepare(current,'"+kind+"','Review · Zürich to Milan').files)").arrayBuffer()
  fs.writeFileSync(path.join(dest,kind+suffix+'.zip'),Buffer.from(bytes))
  fs.writeFileSync(path.join(dest,kind+suffix+'.json'),data)
 }
 for(const data of ['{', '{}', config("JSON.stringify({...buildProject(defaults),allowedThemes:['jade']})")]){
  await nodes.profile.onchange({target:{files:[{size:data.length,text:async()=>data}]}})
  assert(nodes.download.disabled&&nodes.status.className==='error')
 }
 console.log('New app, redesign and invalid input tests passed.')
}
run().catch(e=>{console.error(e);process.exitCode=1})
