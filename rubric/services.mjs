import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {createRequire} from 'node:module'
import {root} from '../reference/scripts/build.mjs'
const {chromium}=createRequire(new URL('../reference/package.json',import.meta.url))('playwright')
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
  for(const [task,width,height] of [['preview',1280,900],['dev',390,844]]){
    const win=process.platform==='win32'
    const child=spawn(win?process.execPath:'npm',win?['scripts/serve.mjs',...(task==='dev'?['--dev']:[])]:['run',task],
      {cwd:root,detached:!win,env:{...process.env,PORT:'0'},stdio:['ignore','pipe','inherit']})
    let timer
    const done=once(child,'exit')
    try{
      const url=await new Promise((resolve,reject)=>{
        timer=setTimeout(()=>reject(Error('启动超时')),25000)
        child.once('error',reject)
        child.once('exit',()=>reject(Error('启动失败')))
        let buf=''
        child.stdout.on('data',part=>{
          buf+=part.toString()
          const match=buf.match(/http:\/\/127\.0\.0\.1:\d+\/studio\/drawers\//)
          if(match)resolve(match[0])
        })
      })
      clearTimeout(timer)
      const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:1})
      const resp=await p.goto(url)
      await p.waitForSelector('[data-ready="yes"]')
      const sources=await p.evaluate(()=>performance.getEntriesByType('resource').map(x=>x.name))
      const text=await p.textContent('#remaining')
      if(!resp.ok()||sources.some(x=>!x.startsWith(url))||text!=='128')throw Error('服务回查不符合')
      console.log(task,width+'×'+height,browser.version(),url,'HTTP',resp.status(),'本机资源',sources.length,'啮合',text)
      await p.close()
    }finally{
      clearTimeout(timer)
      if(child.pid&&child.exitCode===null){
        if(win)child.kill();else process.kill(-child.pid,'SIGTERM')
        await done
      }
    }
  }
}finally{await browser.close()}
