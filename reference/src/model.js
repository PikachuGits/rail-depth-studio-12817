import * as T from 'three'
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js'

function paint(w,h,fn) {
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  fn(c.getContext('2d'))
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}
const materials=new Map()
function finish(hex,metalness=.18,roughness=.58) {
  const k=[hex,metalness,roughness].join()
  if(!materials.has(k))materials.set(k,new T.MeshStandardMaterial({color:hex,roughness,metalness}))
  return materials.get(k)
}
function mount(parent,obj,x,y,z) {
  obj.position.set(x,y,z)
  parent.add(obj)
  return obj
}
function mesh(parent,geo,mat,...p) {
  const m=mount(parent,new T.Mesh(geo,mat),...p)
  m.castShadow=m.receiveShadow=true
  return m
}
function block(parent,size,pos,mat,r=0) {
  const g=r?new RoundedBoxGeometry(...size,2,r):new T.BoxGeometry(...size)
  return mesh(parent,g,typeof mat==='string'?finish(mat):mat,...pos)
}
function print(parent,w,h,pos,fn) {
  const mat=new T.MeshBasicMaterial({map:paint(w*6,h*6,fn),transparent:true,depthWrite:false})
  return mount(parent,new T.Mesh(new T.PlaneGeometry(w,h),mat),...pos)
}
const chalk=finish('#e5e6de'),graphite=finish('#272b2b',.35),silver=finish('#c3c9c9',.62,.35)
const rubber=finish('#1f2322',0),oxide=finish('#f25321',.13,.38)
function bolt(parent,pos,side=false) {
  const pin=mount(parent,new T.Group(),...pos)
  if(side)pin.rotation.y=Math.PI/2
  mesh(pin,new T.CylinderGeometry(2.8,3,1.35,18),silver,0,0,0).rotation.x=Math.PI/2
  mesh(pin,new T.CylinderGeometry(1.4,1.4,.28,6),graphite,0,0,.7).rotation.x=Math.PI/2
}
function contents(g,i) {
  if(i===0){
    // Hexagonal drawing pencils, all tips pointing toward the maker's left hand.
    const walnut=finish('#d8ad78',0),lead=finish('#282624')
    block(g,[218,11,108],[-34,5,56],rubber,2)
    block(g,[24,7,208],[101,3,0],rubber,1)
    for(const [j,color] of ['#e24927','#de9128','#efc345','#508b6e','#277c9a','#405271'].entries()){
      const pen=mount(g,new T.Group(),-34+(j%2)*10,16,89-j*13)
      const barrel=finish(color,.05)
      mesh(pen,new T.CylinderGeometry(5.2,5.2,174,6),barrel,0,0,0).rotation.z=Math.PI/2
      for(const [from,to,long,x,mat] of [[.9,5.2,12,-93,walnut],[0,1.1,4,-101,lead],[5.2,5.2,4,82,silver],[5.2,5.2,6,90,graphite]]){
        mesh(pen,new T.CylinderGeometry(from,to,long,12),mat,x,0,0).rotation.z=Math.PI/2
      }
    }
    block(g,[3,17,223],[78,8,0],graphite,1)
    block(g,[22,4,208],[101,9,0],silver,1)
    const scale=print(g,22,208,[101,11.1,0],c=>{c.fillStyle='#303335';for(let y=0;y<100;y++)c.fillRect(0,24+12*y,y%5===0?52:22,3)})
    scale.rotation.x=-Math.PI/2
    block(g,[25,17,53],[135,10,64],chalk,3)
    block(g,[26,18,31],[135,10,64],oxide,1)
  }else if(i===1){
    for(const [col,row] of [['#b13f27','#d95a2b','#ee9049','#ffc972'],['#12394d','#377391','#5d9ca2','#a3beba'],['#40453d','#697365','#9ba879','#e1e1a9']].entries()){
      row.forEach((color,k)=>block(g,[91,5,80],[-102+102*col,3+5*k,67-k*32],color,2))
    }
  }else{
    block(g,[279,8,33],[0,5,89],silver,2)
    for(let j=0;j<3;j++){
      mesh(g,new T.CylinderGeometry(7,7,183,18),graphite,0,8,53-21*j).rotation.z=Math.PI/2
      block(g,[47,16,16],[80,8,53-21*j],j===0?oxide:chalk,4)
    }
  }
}
function contact(parent,x,z,w,d,opacity) {
  const map=paint(128,128,c=>{
    const fade=c.createRadialGradient(64,64,0,64,64,64)
    fade.addColorStop(0,'#141615');fade.addColorStop(.55,'#14161592');fade.addColorStop(1,'#14161500')
    c.fillStyle=fade;c.fillRect(0,0,128,128)
  })
  const plane=mount(parent,new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,opacity,transparent:true,depthWrite:false})),x,.1,z)
  plane.rotation.x=-Math.PI/2
}
export function createScene(scene) {
  scene.add(new T.HemisphereLight(0xfffefa,0xe7e7ed,1.93))
  function light(x,y,z,intensity) {
    const l=mount(scene,new T.DirectionalLight(0xfffaf1,intensity),x,y,z)
    mount(scene,l.target,0,100,0)
    return l
  }
  const key=light(-350,690,400,1.9)
  key.castShadow=true
  Object.assign(key.shadow.camera,{left:-390,right:390,top:390,bottom:-390,near:110,far:1300})
  key.shadow.normalBias=.55
  key.shadow.bias=-.0001
  key.shadow.mapSize.set(1024,1024)
  key.shadow.radius=4
  light(135,350,-490,1.25)
  const ground=mount(scene,new T.Mesh(new T.PlaneGeometry(2000,2000),new T.ShadowMaterial({opacity:.02})),0,0,0)
  ground.rotation.x=-Math.PI/2;ground.receiveShadow=true
  contact(scene,21,-17,665,490,.36)
  contact(scene,0,10,510,376,.6)
  const cabinet=mount(scene,new T.Group(),0,0,0)
  for(const x of [-149,149])for(const z of [-99,99]){
    mesh(cabinet,new T.CylinderGeometry(12,11,13,24),rubber,x,6.5,z)
    contact(scene,x,z,74,64,.73)
  }
  block(cabinet,[340,12,252],[0,17,0],chalk,4)
  block(cabinet,[340,12,252],[0,221,0],chalk,4)
  block(cabinet,[326,200,7],[0,119,-122],graphite,1)
  for(const sign of [-1,1]){
    block(cabinet,[10,204,252],[sign*165,119,0],chalk,3)
    block(cabinet,[4,196,235],[sign*158,119,0],graphite)
  }
  for(const z of [-106,106])for(const y of [39,199])bolt(cabinet,[170,y,z],true)
  // Recessed carrying grip and a narrow identification strip on the top plate.
  block(cabinet,[130,2,39],[0,227,0],finish('#c2c4bc'),1)
  block(cabinet,[126,2,35],[0,228,0],graphite,1)
  block(cabinet,[109,6,20],[0,231,0],rubber,3)
  for(const x of [-58,58]){
    block(cabinet,[14,6,24],[x,231,0],silver,2)
    mesh(cabinet,new T.CylinderGeometry(2,2,1,16),graphite,x,234,0)
  }
  for(let j=-13;j<=13;j++)block(cabinet,[1.3,1,14],[j*3.55,234,0],graphite,.45)
  const seal=print(cabinet,75,12,[100,227.1,96],c=>{
    c.fillStyle='#363936';c.fillRect(0,0,450,72)
    c.fillStyle='#f8f8ef';c.font='bold 42px monospace';c.fillText('STAK   D—03',19,50)
    c.fillStyle='#fc5525';c.fillRect(361,8,79,56)
  })
  seal.rotation.x=-Math.PI/2
  const logo=print(cabinet,117,61,[170.08,87,0],c=>{
    c.fillStyle='#262a28';c.font='900 120px Arial';c.fillText('STAK',15,112)
    c.fillStyle='#f05523';c.fillRect(364,31,25,80)
    c.fillStyle='#3d403c';c.font='600 32px monospace';c.fillText('D–03   /   STUDIO SERIES',20,174)
    c.fillRect(20,217,600,3)
    for(let j=0;j<92;j++)c.fillRect(20+j*4,254,[1,2,3,1,1,3,2][j%7],53)
    c.fillText('03',543,304)
  })
  logo.rotation.y=Math.PI/2
  const slots=print(cabinet,174,20,[170.08,176,0],c=>{
    c.fillStyle='#686c68'
    for(let j=0;j<23;j++){c.beginPath();c.roundRect(8+j*45,8,20,99,10);c.fill()}
  })
  slots.rotation.y=Math.PI/2
  block(cabinet,[320,4,248],[0,215,3],graphite)
  const drawers=[]
  for(let i=0;i<3;i++){
    const y=183-64*i
    block(cabinet,[320,4,248],[0,y-32,3],graphite)
    const g=mount(cabinet,new T.Group(),0,y,0)
    g.userData.layer=i
    block(g,[302,6,240],[0,-21,0],graphite,2)
    block(g,[300,34,5],[0,-7,-117.5],graphite)
    const rails=[]
    for(const sign of [-1,1]){
      block(g,[7,40,240],[sign*151,-5,0],graphite,1)
      const rail=block(g,[3,17,240],[sign*156,0,0],silver,1)
      rails.push(rail)
      block(g,[1,5,236],[sign*157.5,0,0],rubber)
      for(const z of [106,44,-35,-96])bolt(g,[sign*158,0,z],true)
    }
    contents(mount(g,new T.Group(),0,-17,0),i)
    const face=block(g,[315,60,10],[0,0,125],chalk,3)
    print(g,34,19,[-126,0,130.1],c=>{
      c.fillStyle='#2a2d29';c.font='bold 98px monospace';c.fillText('0'+(i+1),34,92)
    })
    for(const x of [-47,47])block(g,[12,13,18],[x,0,137],graphite,3)
    const grip=block(g,[111,16,13],[0,0,146],graphite,4)
    for(let j=-9;j<=9;j++)block(g,[1,9,.7],[j*3.8,0,152.5],rubber)
    for(const x of [-143,143])for(const dy of [-16,16])bolt(g,[x,dy,130])
    drawers.push({g,face,grip,rails})
  }
  function position(layer,actual){
    drawers.forEach(({g,face},i)=>{
      g.position.z=i===layer?actual:0
      face.material=i===layer?oxide:chalk
    })
    cabinet.updateMatrixWorld(true)
  }
  return {cabinet,drawers,position}
}
