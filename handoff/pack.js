// Static references are pre-compressed at build time. Project data stays local.
const enc = new TextEncoder()
const crcTable = Array.from({length:256}, (_,i)=>{
  for(let n=0;n<8;n++) i=(i>>>1)^((i&1)?0xedb88320:0)
  return i>>>0
})
function checksum(bytes){
  let n=0xffffffff
  for(const b of bytes)n=(n>>>8)^crcTable[(n^b)&255]
  return (n^0xffffffff)>>>0
}
function words(...items){
  const bytes=[]
  for(const item of items){
    let n=Array.isArray(item)?item[0]:item
    for(let i=0;i<(Array.isArray(item)?4:2);i++){bytes.push(n&255);n>>>=8}
  }
  return new Uint8Array(bytes)
}
function archive(files){
  const pieces=[],directory=[]
  let offset=0,centralSize=0
  for(const [path,source] of Object.entries(files)){
    const name=enc.encode(path),stored=typeof source==='string'
    const data=stored?enc.encode(source):Uint8Array.from(atob(source.data),c=>c.charCodeAt(0))
    const fields=[20,0x800,stored?0:8,0,33,[stored?checksum(data):source.crc],[data.length],[stored?data.length:source.size],name.length,0]
    const header=words([0x04034b50],...fields)
    const record=words([0x02014b50],20,...fields,0,0,0,[0],[offset])
    pieces.push(header,name,data)
    directory.push(record,name)
    offset+=header.length+name.length+data.length
    centralSize+=record.length+name.length
  }
  const count=Object.keys(files).length
  return new Blob([...pieces,...directory,words([0x06054b50],0,0,count,count,[centralSize],[offset],0)],{type:'application/zip'})
}
const safeText=value=>String(value||'').replace(/[\r\n\x00-\x1f]/g,' ').trim()
function checkProfile(p){
  validate(p)
  if(p.app!=null&&typeof p.app!=='string')throw Error('Check the app name.')
  if(!['theme','inter','editorial','plex'].includes(p.fontProfile)||!['theme','precise','balanced','soft'].includes(p.shape)||!['compact','standard','roomy'].includes(p.density))throw Error('Check the font, shape and density in the configurator.')
  for(const id of p.allowedThemes){
    const item=p.themeTokens[id]
    if(!['light','dark'].every(mode=>['bg','fg','panelbg','accent','ink','alt','muted','sel'].every(k=>typeof item.colors?.[mode]?.[k]==='string'&&color.test(item.colors[mode][k]))))throw Error('Missing colors for '+id)
  }
  return p
}
function prepare(p,kind,brief,approved=false){
  checkProfile(p)
  if(!['new','existing'].includes(kind))throw Error('Select a project type.')
  const app=safeText(p.app)||'Target app'
  const themeSummary=p.allowedThemes.map(k=>p.themeTokens[k].name).join(', ')
  const name=app.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'App'
  const plan=approved===true
    ? 'The target view is approved. Proceed with implementation. Complete the technical and visual checks.'
    : 'Show light and dark previews first. Leave the target app unchanged and wait for my decision before implementation. Ask whether to accept, revise or discard the design.'
  const text=templates[kind].replace('\n\n','\n\n## Workflow\n\n'+plan+'\n\n')+'\n## Project\n\n'+[
    'App · '+app,'Start · '+p.theme,'Approved · '+themeSummary,
    'Theme picker · '+(p.showThemePicker?'Yes':'No'),
    'Mode · '+p.mode,'Style · '+p.style+' / '+p.variant,
    'App colors · '+(Object.keys(p.appColors||{}).join(', ')||'none'),
    'Font · '+p.fontProfile,'Shape · '+p.shape,'Density · '+p.density
  ].map(line=>'- '+line).join('\n')+'\n\n## My brief\n\n'+(brief.trim()||'Use the instructions I provided in chat.')+'\n'
  return {
    filename:'Chroma_'+name+'_'+(kind==='new'?'New':'Redesign')+'.zip',
    text, files:{'BRIEF.md':text,'chroma-project.json':JSON.stringify(p,null,2)+'\n','ACCEPTANCE.md':templates.acceptance,...references}
  }
}
