// Run with the unpacked package directory and a temporary destination.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const [dir,dest]=process.argv.slice(2)
const read=f=>fs.readFileSync(path.join(dir,f),'utf8')
const nodes={},document={
 getElementById(id){return nodes[id]??={dataset:{},replaceChildren(){},value:'',style:{setProperty(){}},setAttribute(){}}},
 querySelectorAll(){return []},querySelector(){return {value:'existing'}},createElement(){return {style:{},append(){},setAttribute(){}}}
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
  const data=JSON.stringify(sample)
  await nodes.profile.onchange({target:{files:[{size:data.length,text:async()=>data}]}})
  assert(!nodes.download.disabled)
  const pack=start("prepare(current,'"+kind+"','Prüfung · über den Pass')")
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
