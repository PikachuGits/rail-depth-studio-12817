import {createHash} from 'node:crypto'
import {readFile,readdir,stat} from 'node:fs/promises'
import {resolve,relative,sep} from 'node:path'
import {root} from '../reference/scripts/build.mjs'
const folder=resolve(root,'..')
const index=JSON.parse(await readFile(resolve(folder,'rubric/inventory.json')))
const files=Object.keys(index)
const read=name=>readFile(resolve(folder,name))
const sources=String(await read('SOURCES.md'))
const signature=buf=>createHash('sha256').update(buf).digest('hex')
const ignored=['reference/.checks','reference/node_modules','reference/dist','.git']
const all=[]
async function list(dir){
  for(const entry of await readdir(dir,{withFileTypes:true})){
    const full=resolve(dir,entry.name),short=relative(folder,full).split(sep).join('/')
    if(ignored.includes(short)||entry.name==='.DS_Store')continue
    if(entry.isDirectory())await list(full)
    else if(!entry.isFile())throw Error('意外文件类型 '+short)
    else all.push(short)
  }
}
await list(folder)
for(const name of files){
  if(!all.includes(name))throw Error('缺失材料 '+name)
  if(!sources.includes(name))throw Error('缺失来源 '+name)
  if(index[name]&&signature(await read(name))!==index[name])throw Error('归档内容改变 '+name)
  if(name.startsWith('rubric/licenses/')){
    const dist=name.replace('rubric/licenses/','reference/node_modules/')
    if(!(await read(name)).equals(await read(dist)))throw Error('许可与安装包不符 '+name)
  }
}
for(const name of all)if(!files.includes(name))throw Error('清单外文件 '+name)
const deps=JSON.parse(await read('reference/package-lock.json')).packages
for(const [path,info] of Object.entries(deps)){
  if(!path)continue
  const installed=JSON.parse(await read('reference/'+path+'/package.json'))
  if(installed.version!==info.version||!info.integrity||!info.resolved.startsWith('https://registry.npmjs.org/'))throw Error('依赖不符 '+path)
}
const rows=JSON.parse(await read('rubric/evidence/results.json'))
const images=new Set(rows.map(r=>r.screenshot))
for(const r of rows)if(r.result!=='是'||!files.includes('rubric/evidence/'+r.screenshot))throw Error('缺证或判否 '+r.screenshot)
if(rows.length!==184||images.size!==56)throw Error('测试覆盖缺失')
console.log('材料',files.length,'项；实测记录',rows.length,'条；截图',images.size,'张；依赖',Object.keys(deps).length-1,'项')
