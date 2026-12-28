import {createServer} from 'node:http'
import {readFile,watch} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
import {pathToFileURL} from 'node:url'
import {root,build} from './build.mjs'
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.txt':'text/plain'}
export async function start(folder=resolve(root,'dist'),port=0) {
  const srv=createServer(async(req,res)=>{
    try{
      const path=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname)
      if(!path.startsWith('/studio/drawers/'))throw Error()
      const file=resolve(folder,path.slice('/studio/drawers/'.length)||'index.html')
      if(!file.startsWith(folder+sep)||!mime[extname(file)])throw Error()
      const body=await readFile(file)
      res.writeHead(200,{'Content-Type':mime[extname(file)]+'; charset=utf-8','Cache-Control':'no-store'})
      res.end(body)
    }catch{res.writeHead(404);res.end()}
  })
  await new Promise((ok,bad)=>srv.on('error',bad).listen(port,'127.0.0.1',ok))
  return {url:'http://127.0.0.1:'+srv.address().port+'/studio/drawers/',stop:()=>new Promise(ok=>{srv.close(ok);srv.closeAllConnections()})}
}
if(pathToFileURL(process.argv[1]).href===import.meta.url) {
  const dev=process.argv.includes('--dev')
  if(dev)await build()
  const server=await start(undefined,Number(process.env.PORT??(dev?5173:4173)))
  console.log(server.url)
  if(dev)for(const dir of ['src','../inputs']){
    void (async()=>{for await(const event of watch(resolve(root,dir))) {
      await build()
      console.log(event.filename,'updated, reload page')
    }})()
  }
}
