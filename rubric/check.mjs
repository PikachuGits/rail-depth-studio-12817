import {createRequire} from 'node:module'
import {mkdir,writeFile,readFile,stat} from 'node:fs/promises'
import {resolve} from 'node:path'
import {build,root} from '../reference/scripts/build.mjs'
import {start} from '../reference/scripts/serve.mjs'
import {sample} from './measure.mjs'
const require=createRequire(resolve(root,'package.json'))
const {chromium}=require('playwright'),{PNG}=require('pngjs')
const mode=process.argv[2]
if(!['test','replay','fault'].includes(mode))throw Error('unknown suite')
const plan=JSON.parse(await readFile(new URL('expected.json',import.meta.url)))
const original=JSON.parse(await readFile(resolve(root,'../inputs/case.json')))
const dir=resolve(root,'.checks',mode)
await mkdir(dir,{recursive:true})
const save=(name,body)=>writeFile(resolve(dir,name),body)
const records=[],proofs=new Set(),problems=[]
let width,height,step,png,prev,browser
function check(code,action,expected,actual,pass) {
  const row={width,step,code,action,expected,actual,result:pass?'是':'否',screenshot:png}
  records.push(row)
  if(!pass)throw Error(width+' 第'+step+'步 '+code+' '+action+' 期望 '+JSON.stringify(expected)+' 实测 '+JSON.stringify(actual))
}
async function pageAt(folder,fn,issue=''){
  const srv=await start(folder)
  const ctx=await browser.newContext({viewport:{width,height},locale:'zh-CN',deviceScaleFactor:1,reducedMotion:'reduce'})
  try{
    const p=await ctx.newPage()
    p.setDefaultTimeout(20000)
    p.on('pageerror',e=>problems.push(e.message))
    p.on('console',m=>{if(m.type()==='error'){console.log(width,step,png,m.text(),m.location());problems.push(m.text())}})
    await p.route('**/*',r=>{
      if(r.request().url().startsWith(srv.url))return r.continue()
      problems.push('non-local request');return r.abort()
    })
    await p.clock.setFixedTime(new Date('2026-02-01T00:00:00Z'))
    if(issue==='gl')await p.addInitScript(()=>{
      const f=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(t,...args){return t==='webgl2'?null:f.call(this,t,...args)}
    })
    const r=await p.goto(srv.url)
    await p.waitForSelector('body[data-ready]')
    const state=await p.getAttribute('body','data-ready')
    if(!r.ok()||state!==(issue?'error':'yes'))throw Error('启动 '+state+' '+await p.textContent('#fatal'))
    await fn(p)
    if(problems.length)throw Error(problems.join(','))
  } finally {await ctx.close();await srv.stop()}
}
async function fresh(data,name,fn,issue){
  const sub=resolve(dir,width+'-'+name)
  await mkdir(sub,{recursive:true})
  const input=resolve(sub,'case.json'),dist=resolve(sub,'dist')
  await writeFile(input,JSON.stringify(data,null,2)+'\n')
  await build(dist,input)
  await pageAt(dist,fn,issue)
}
async function shot(p,name){
  png=width+'-'+name+'.png'
  await p.mouse.move(2,2)
  await p.evaluate(()=>window.scrollTo(0,0))
  const buf=await p.screenshot({fullPage:true,animations:'disabled'})
  await save(png,buf);proofs.add(png)
  return PNG.sync.read(buf)
}
async function capture(p,name){
  await shot(p,name)
  return await p.evaluate(sample)
}
const close=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<1e-6
function verify(s,[x,t,r],layer=1) {
  check('Q1','x='+x+' 滑轨剩余啮合原值',r,s.remaining,close(s.remaining,r))
  const selected=s.rails[layer]
  check('Q2','独立投影、滑轨网格、拉手、各层矩阵','啮合 '+r+'，抽出 '+t+'，各项误差 < 1e-6',s,
    close(s.x,x)&&close(s.actual,t)&&close(selected.inside,r)&&s.rails.every((v,i)=>v.count>100&&close(v.depth,240)&&close(v.travel,i===layer?t:0)&&v.alignment<1e-6)&&s.markError<1e-6&&s.sideError<1e-6)
  const shown=n=>String(Number(n.toFixed(2)))
  check('F1','输入、状态、面板和标记同步',[x,shown(t),shown(r),layer],[s.input,s.actualText,s.remainingText,s.layer],
    s.input===String(x)&&s.actualText===shown(t)&&s.remainingText===shown(r)&&s.selected===String(layer)&&s.layer===layer&&s.detail.includes(plan.contents[layer])&&!s.error&&s.length===shown(t)+' mm')
  check('V1','可见实体、标记、视口边界、文字碰撞和 GL','着色像素 >10000、橙红面 >150、无溢出或 GL 错误、尺寸可见',
    [s.covered,s.colored,s.clip,s.overflow,s.glError,s.plane],s.covered>10000&&s.colored>150&&!s.clip.length&&!s.overflow&&!s.glError&&s.plane==='block'&&s.cap==='WebGL2 就绪')
}
async function repeat(){
  for(const [i,expected] of plan.trip.entries()){
    step=i+1
    await fresh({...original,x:expected[0]},'cold'+step,async p=>{
      if(mode==='fault'&&step===2)await p.evaluate(last=>{
        const f=window.inspectDrawer
        window.inspectDrawer=()=>({...f(),remaining:last})
        document.querySelector('#remaining').textContent=String(last)
      },prev)
      const s=await capture(p,'cold'+step)
      verify(s,expected)
      prev=s.remaining
      console.log(width,'独立重建 第'+step+'步',s.x,s.actual,s.remaining,s.rails[1].inside)
    })
  }
}
async function flow(p){
  const click=k=>p.locator(k).click()
  const edit=async x=>{await p.fill('#x',String(x));await click('#apply')}
  step=1
  const base=await capture(p,'base')
  verify(base,plan.trip[0])
  step=2;await edit(205)
  const far=await capture(p,'205')
  verify(far,plan.trip[1])
  check('F2','超限位反馈且画面发生变化','超出 25 mm、模型像素变化',far.message,far.message.includes('25 mm')&&far.hash!==base.hash)
  step=3;await edit(112)
  const back=await capture(p,'return')
  verify(back,plan.trip[2])
  check('V2','复原模型帧',base.hash,back.hash,base.hash===back.hash)
  step='错误'
  for(const [i,bad] of ['',-2,'no',241].entries()){
    await edit(bad)
    const s=await capture(p,'bad'+i)
    check('F3','输入 '+JSON.stringify(bad)+' 后只提示错误','x 报错且保持 112／128 与原模型',
      [s.error,s.x,s.remaining,s.hash],s.error.includes(' x ')&&s.hash===base.hash&&s.x===112&&s.remaining===128)
  }
  step='边界'
  for(const expected of plan.limits){
    await edit(expected[0])
    const s=await capture(p,'limit-'+expected[0])
    verify(s,expected)
    if(s.x===240)check('Q3','目标 205 与 240 停于同一位置',far.hash,s.hash,s.hash===far.hash)
  }
  step='侧视';await edit(205);await click('#side')
  const side=await capture(p,'side')
  verify(side,plan.trip[1])
  check('V3','正交视图与测量长度','相机切换，刻线投影误差 < 1e-6',[side.pose,side.sideError],side.pose.side&&side.sideError<1e-6&&side.hash!==far.hash)
  await click('#plus');const zoom=await capture(p,'zoom')
  verify(zoom,plan.trip[1])
  check('F4','放大不改行程','比例 >1，内容不变',zoom.pose.zoom,zoom.pose.zoom>1&&zoom.hash!==side.hash)
  await click('#home');const home=await capture(p,'home')
  check('F4','视角复位保留目标',[205,far.hash],[home.x,home.hash],home.x===205&&home.hash===far.hash&&!home.pose.side)
  step='拨动'
  await click('#reset')
  const [x,y]=await p.evaluate(()=>{scrollTo(0,0);return inspectDrawer().handle})
  await p.mouse.move(x,y);await p.mouse.down()
  await p.mouse.move(x-width*.067,y+width*.02,{steps:5});await p.mouse.up()
  const drag=await capture(p,'drag')
  const moved=Math.min(180,drag.x)
  verify(drag,[drag.x,moved,240-moved])
  check('F5','拖动三维拉手','抽出量 >112 且选择第二层',[drag.actual,drag.selection],drag.selection===1&&drag.actual>112)
  const box=await p.locator('#scene').boundingBox()
  await p.mouse.move(box.x+16,box.y+box.height*.45)
  await p.mouse.down();await p.mouse.move(box.x+78,box.y+box.height*.45+15,{steps:3});await p.mouse.up()
  const orbit=await capture(p,'orbit')
  check('F6','拖动背景','改变镜头，未选别层或改变目标',[orbit.pose,orbit.layer,orbit.x],orbit.pose.yaw!==drag.pose.yaw&&orbit.x===drag.x&&orbit.layer===1&&orbit.hash!==drag.hash)
  await click('#reset')
  const firstGrip=await p.evaluate(()=>{
    scrollTo(0,0)
    const s=inspectDrawer(),el=document.querySelector('canvas').getBoundingClientRect()
    const mul=(m,p)=>[0,1,2,3].map(i=>p.reduce((a,v,j)=>a+m[i+4*j]*v,0))
    const [x,y,,w]=mul(s.projection,mul(s.camera,[...s.model[0].grip.slice(12,15),1]))
    return [el.x+(1+x/w)*el.width/2,el.y+(1-y/w)*el.height/2]
  })
  await p.mouse.click(...firstGrip)
  const first=await capture(p,'first')
  verify(first,plan.trip[0],0)
  check('F6','点击可见上层拉手',0,first.selection,first.selection===0)
  await click('#side')
  const plate=await p.locator('#scene').boundingBox()
  await p.mouse.click(plate.x+plate.width*.65,plate.y+plate.height*.5)
  const covered=await capture(p,'plate')
  check('F6','点击遮住中层的外壳','仍为第一层',[covered.layer,covered.selection],covered.layer===0&&covered.selection===0)
  await click('#home');await click('[data-i="2"]')
  const third=await capture(p,'third')
  verify(third,plan.trip[0],2)
  await p.locator('#slide').press('ArrowRight')
  const slide=await capture(p,'slider');verify(slide,[113,113,127],2)
  check('F7','档位控件键盘 +1',113,slide.x,slide.x===113)
  step='连续复位'
  await click('#plus');await click('#side')
  for(const i of [1,2]){
    await click('#reset')
    const s=await capture(p,'reset'+i)
    verify(s,plan.trip[0])
    check('F8','第 '+i+' 次重置，清除选中项',[base.hash,null],[s.hash,s.selection],s.hash===base.hash&&s.selection===null&&JSON.stringify(s.pose)===JSON.stringify(base.pose))
  }
}
try{
  browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  console.log(mode,'Chromium',browser.version(),'DPR=1')
  for([width,height] of [[1280,900],[390,844]]){
    if(mode==='test'){
      await pageAt(resolve(root,'dist'),flow)
      step='启动错误'
      for(const [name,data,word] of [['missing',{...original,x:undefined},' x '],['string',{...original,x:'205'},' x '],['gl',original,'WebGL2']]){
        await fresh(data,name,async p=>{
          await shot(p,name)
          const error=await p.textContent('#fatal')
          check('F9','启动 '+name,word,error,error.includes(word)&&await p.isDisabled('#apply'))
        },name)
      }
    }
    await repeat()
  }
  for(const {screenshot} of records){
    if(!proofs.has(screenshot)||!(await stat(resolve(dir,screenshot))).size)throw Error('缺失证据 '+screenshot)
  }
  console.log('全部通过',records.length,'项',proofs.size,'份截图')
} catch(e){console.error(e.stack);process.exitCode=1}
finally {await browser?.close();await save('results.json',JSON.stringify(records,null,2)+'\n')}
