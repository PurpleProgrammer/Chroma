// Run with the unpacked package directory and a temporary destination.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const [dir,dest]=process.argv.slice(2)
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
 const config=page('Chroma_6e.html')
 const start=page('START.html')
 assert(nodes.download.disabled)
 for(const kind of ['existing','new']){
  const sample=config(kind==='existing'?
    "($('exampleX').onclick(),(()=>{const p=project();bundleX(p);return p})())":
    "buildProject({...defaults,variant:'fan'},['jade'],'Neue App')")
  kindInput.value=kind
  nodes.approved.checked=true
  const data=JSON.stringify(sample)
  await nodes.profile.onchange({target:{files:[{size:data.length,text:async()=>data}]}})
  assert(!nodes.download.disabled)
  assert.equal(nodes.approved.checked,false)
  nodes.brief.value='Prüfung · über den Pass'
  nodes.brief.oninput()
  assert.match(nodes.text.textContent,/warte vor der vollständigen Umsetzung/)
  nodes.approved.checked=true
  nodes.approved.onchange()
  const direct=start("prepare(current,kind(),el('brief').value,true)")
  assert.equal(nodes.text.textContent,direct.text)
  assert.match(direct.text,/Setze den Auftrag direkt um/)
  assert(!direct.text.includes('warte vor der vollständigen Umsetzung'))
  assert.match(direct.files['ABNAHME.md'],/## Abschlussbericht/)
  assert.match(direct.files['ABNAHME.md'],/Drag-and-drop/)
  assert.deepEqual(JSON.parse(direct.files['chroma-project.json']),JSON.parse(data))
  kindInput.onchange()
  assert.equal(nodes.approved.checked,false)
  const pack=start("prepare(current,'"+kind+"','Prüfung · über den Pass')")
  assert.equal(nodes.text.textContent,pack.text)
  assert.match(pack.text,/## Vorgehen/)
  if(kind==='existing')assert.match(pack.text,/App-Farben · changedText/)
  assert.match(pack.filename,/^Chroma_[A-Za-z0-9_-]+\.zip$/)
  assert(pack.text.includes('Prüfung · über den Pass'))
  assert(pack.text.includes(kind==='existing'?'Bestehende App':'Neue App'))
  const bytes=await start("archive(prepare(current,'"+kind+"','Prüfung · über den Pass').files)").arrayBuffer()
  fs.writeFileSync(path.join(dest,kind+'.zip'),Buffer.from(bytes))
  fs.writeFileSync(path.join(dest,kind+'.json'),data)
 }
 for(const data of ['{', '{}', config("JSON.stringify({...buildProject(defaults),allowedThemes:['jade']})")]){
  await nodes.profile.onchange({target:{files:[{size:data.length,text:async()=>data}]}})
  assert(nodes.download.disabled&&nodes.status.className==='error')
 }
 console.log('New app, redesign and invalid input tests passed.')
}
run().catch(e=>{console.error(e);process.exitCode=1})
