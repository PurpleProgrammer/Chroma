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
 const config=page('Configurator.html')
 const start=page('START.html')
 for (const file of ['START.html','Preview.html','Configurator.html']) assert(read(file).includes('<html lang="en"'))
 for (const file of ['Preview.html','Configurator.html']) assert(read('START.html').includes('href="'+file+'"'))
 assert(read('Configurator.html').includes('Download preview as JSON'))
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
  assert.match(nodes.text.textContent,/wait for my decision before implementation/)
  nodes.approved.checked=true
  nodes.approved.onchange()
  const direct=start("prepare(current,kind(),el('brief').value,true)")
  assert.equal(nodes.text.textContent,direct.text)
  assert.match(direct.text,/Proceed with implementation/)
  assert(!direct.text.includes('wait for my decision before implementation'))
  assert.match(direct.files['ACCEPTANCE.md'],/## Final report/)
  assert.match(direct.files['ACCEPTANCE.md'],/Drag-and-drop/)
  assert.deepEqual(JSON.parse(direct.files['chroma-project.json']),JSON.parse(data))
  kindInput.onchange()
  assert.equal(nodes.approved.checked,false)
  const pack=start("prepare(current,'"+kind+"','Review · Zürich to Milan')")
  assert.equal(nodes.text.textContent,pack.text)
  assert.match(pack.text,/## Workflow/)
  if(kind==='existing')assert.match(pack.text,/App colors · changedText/)
  assert.match(pack.filename,/^Chroma_[A-Za-z0-9_-]+\.zip$/)
  assert(pack.text.includes('Review · Zürich to Milan'))
  assert(pack.text.includes(kind==='existing'?'Existing app':'New app'))
  const bytes=await start("archive(prepare(current,'"+kind+"','Review · Zürich to Milan').files)").arrayBuffer()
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
