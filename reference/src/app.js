import * as T from 'three'
import {createScene} from './model.js'
const $=id=>document.getElementById(id)
const buttons=[...document.querySelectorAll('[data-i]')]
function fail(message) {
  $('fatal').hidden=false
  $('fatal').textContent=message
  $('cap').textContent='无法显示模型'
  document.querySelectorAll('input,button').forEach(el=>el.disabled=true)
  document.body.dataset.ready='error'
}
function checkCase(sample) {
  if(!sample || !Number.isFinite(sample.x)||sample.x<0||sample.x>240)throw Error('case.json 的 x 应为 0 到 240 之间的数值。')
  for(const [k,v] of [['depth',240],['minimum',60]])if(sample[k]!==v)throw Error('case.json 的 '+k+' 必须是 '+v+'。')
  if(!Array.isArray(sample.layers)||sample.layers.length!==3)throw Error('case.json 的 layers 应有三层。')
  sample.layers.forEach((layer,i)=>{
    for(const k of ['name','contents'])if(typeof layer?.[k]!=='string'||!layer[k].trim())throw Error('case.json 的 layers['+i+'].'+k+' 须为非空文字。')
  })
}
function run(data,renderer){
  const canvas=$('scene')
  const {depth,minimum,layers}=data
  const limit=depth-minimum
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  const scene=new T.Scene(), model=createScene(scene)
  const perspective=new T.PerspectiveCamera(26,1,1,4500)
  const side=new T.OrthographicCamera(-1,1,1,-1,1,4500)
  const cast=new T.Raycaster()
  const state={layer:1,x:data.x,selection:null}
  const defaultCamera={yaw:36,pitch:21,zoom:1,side:false}
  const pose={...defaultCamera}
  let width,height,camera,drag
  const vec=(...p)=>new T.Vector3(...p)
  const clamp=T.MathUtils.clamp
  const show=n=>String(Number(n.toFixed(2)))
  const projection=p=>{
    const k=p.clone().project(camera)
    return [(k.x+1)*width/2,(1-k.y)*height/2]
  }
  function measure(){
    const g=model.drawers[state.layer].g
    const anchor=projection(g.localToWorld(vec(154,0,pose.side?126:130)))
    const aft=projection(vec(171,g.position.y,126))
    const [x,y]=anchor
    const mobile=width<520
    let tx=clamp(x+(mobile?61:90),44,width-44),ty=clamp(y+(mobile?23:41),84,height-84)
    let path='M'+x+' '+y+' L'+(tx-34)+' '+ty+' H'+tx+' M'+x+' '+(y-3)+' v6'
    if(pose.side){
      const line=Math.max(87,y-(mobile?42:58))
      tx=clamp((aft[0]+x)/2,43,width-43)
      ty=line-18
      path='M'+x+' '+y+' V'+(line-4)+' v4 H'+aft[0]+' v-4 V'+y
    }
    $('ticks').setAttribute('d',path)
    $('callout').setAttribute('transform','translate('+tx+' '+ty+')')
    $('length').textContent=show(state.actual)+' mm'
    const hidden=!pose.side&&hit(x,y)!==state.layer
    $('dimension').style.display=hidden||x<0||x>width||y<0||y>height?'none':'block'
  }
  function draw() {
    width=canvas.clientWidth;height=canvas.clientHeight
    if(!width||!height)return
    const span=Math.max(645*height/width,455)
    const origin=vec(0,117,61)
    camera=pose.side?side:perspective
    if(pose.side){
      const h=span/pose.zoom,w=h*width/height
      Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
      camera.position.set(1490,117,86)
      origin.z=86
    }else{
      const dist=span/(2*Math.tan(13*Math.PI/180)*pose.zoom)
      const yaw=T.MathUtils.degToRad(pose.yaw),pitch=T.MathUtils.degToRad(pose.pitch)
      camera.aspect=width/height
      camera.position.setFromSphericalCoords(dist,Math.PI/2-pitch,yaw).add(origin)
    }
    camera.lookAt(origin)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    renderer.render(scene,camera)
    measure()
    $('view').setAttribute('aria-pressed',String(!pose.side))
    $('side').setAttribute('aria-pressed',String(pose.side))
    $('hint').textContent=pose.side?'拖动抽屉 · 等距测量':'拖动拉手开合 · 拖动背景旋转'
    $('minus').disabled=pose.zoom<=.78
    $('plus').disabled=pose.zoom>=1.3
  }
  function update(x,layer=state.layer,selection=state.selection){
    const actual=Math.min(x,limit),remaining=depth-actual
    Object.assign(state,{x,actual,remaining,layer,selection})
    model.position(layer,actual)
    $('x').value=String(x)
    $('error').textContent=''
    $('x').removeAttribute('aria-invalid')
    $('slide').value=String(Math.round(x))
    $('slide').style.setProperty('--pct',x/depth*100+'%')
    $('remaining').textContent=show(remaining)
    $('actual').textContent=show(actual)
    $('details').textContent='第'+['一','二','三'][layer]+'层 · '+layers[layer].contents
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(layer===i)))
    $('message').textContent=x>limit?'已限位，目标超出 '+show(x-limit)+' mm':x===limit?'已到达限位，保留 60 mm 啮合':'距限位还有 '+show(limit-actual)+' mm'
    document.body.dataset.stop=String(x>=limit)
    draw()
  }
  function hit(x,y){
    cast.setFromCamera({x:2*x/width-1,y:1-2*y/height},camera)
    let obj=cast.intersectObject(model.cabinet,true)[0]?.object
    while(obj){
      if(Number.isInteger(obj.userData.layer))return obj.userData.layer
      obj=obj.parent
    }
    return null
  }
  function point(e){
    const box=canvas.getBoundingClientRect()
    return [e.clientX-box.x,e.clientY-box.y]
  }
  function cancel(){
    if(drag&&canvas.hasPointerCapture(drag.id))canvas.releasePointerCapture(drag.id)
    drag=null
  }
  canvas.onpointerdown=e=>{
    if(e.button!==0||drag)return
    canvas.setPointerCapture(e.pointerId)
    const [x,y]=point(e),layer=hit(x,y)
    if(layer!==null)update(state.x,layer,layer)
    const obj=model.drawers[state.layer].grip
    const p=obj.getWorldPosition(vec())
    const [a,b]=projection(p),[c,d]=projection(p.clone().add(vec(0,0,10)))
    drag={id:e.pointerId,x,y,layer,value:state.x,u:(c-a)/10,v:(d-b)/10,...pose}
  }
  canvas.onpointermove=e=>{
    if(!drag||e.pointerId!==drag.id)return
    const [x,y]=point(e)
    const dx=x-drag.x,dy=y-drag.y
    if(drag.layer!==null){
      const delta=(dx*drag.u+dy*drag.v)/(drag.u**2+drag.v**2)
      update(clamp(Math.round(drag.value+delta),0,depth))
    }else if(!pose.side){
      pose.yaw=clamp(drag.yaw+dx*.32,10,80)
      pose.pitch=clamp(drag.pitch+dy*.26,7,46)
      draw()
    }
  }
  for(const k of ['pointerup','lostpointercapture','pointercancel'])canvas.addEventListener(k,e=>{if(e.pointerId===drag?.id)cancel()})
  function resize(){
    if(!canvas.clientWidth||!canvas.clientHeight)return
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
    draw()
  }
  new ResizeObserver(resize).observe(canvas)
  function setPose(changes){cancel();Object.assign(pose,changes);draw()}
  $('home').onclick=()=>setPose(defaultCamera)
  $('view').onclick=()=>setPose({side:false})
  $('side').onclick=()=>setPose({side:true})
  $('minus').onclick=()=>setPose({zoom:Math.max(.78,pose.zoom-.12)})
  $('plus').onclick=()=>setPose({zoom:Math.min(1.3,pose.zoom+.12)})
  $('reset').onclick=()=>{cancel();Object.assign(pose,defaultCamera);update(data.x,1,null)}
  $('slide').oninput=e=>{cancel();update(Number(e.target.value))}
  document.querySelector('form').onsubmit=e=>{
    e.preventDefault()
    cancel()
    const value=$('x').value.trim()
    if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)||Number(value)>depth){
      $('x').setAttribute('aria-invalid','true')
      $('error').textContent='拖动目标 x 请输入 0 到 240 之间的毫米数。'
      return
    }
    update(Number(value))
  }
  buttons.forEach((btn,i)=>{
    const num=document.createElement('small')
    num.textContent='0'+(i+1)
    btn.append(num,layers[i].name)
    btn.onclick=()=>{cancel();update(state.x,i,i)}
  })
  window.inspectDrawer=()=>{
    const d=model.drawers[state.layer],r=canvas.getBoundingClientRect()
    const handle=projection(d.grip.getWorldPosition(vec()))
    return {...state,pose:{...pose},handle:[handle[0]+r.x,handle[1]+r.y],
      model:model.drawers.map(({g,rails,grip})=>({matrix:g.matrixWorld.toArray(),grip:grip.matrixWorld.toArray(),
        rail:rails[1].matrixWorld.toArray(),vertices:Array.from(rails[1].geometry.attributes.position.array)})),
      camera:camera.matrixWorldInverse.toArray(),projection:camera.projectionMatrix.toArray(),
      size:[width,height],gl:renderer.getContext().getError()}
  }
  renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
  update(data.x)
  document.body.dataset.ready='yes'
}
async function boot(){
  const canvas=$('scene')
  const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true})
  if(!gl)return fail('未检测到 WebGL2。请在 Chromium 开启硬件加速或切换支持 WebGL2 的设备。')
  $('cap').textContent='WebGL2 就绪'
  canvas.addEventListener('webglcontextlost',()=>fail('WebGL2 上下文中断，请刷新页面。'))
  const response=await fetch('./case.json')
  if(!response.ok)throw Error('case.json 加载失败')
  const sample=await response.json().catch(()=>{throw Error('case.json 格式错误')})
  checkCase(sample)
  run(sample,new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}))
}
boot().catch(e=>fail(e.message))
