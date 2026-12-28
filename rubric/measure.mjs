// Executed in the page. Recompute rail travel from mesh vertices and matrices
// without importing the application or Three.js.
export function sample() {
  const s=window.inspectDrawer()
  const $=k=>document.getElementById(k), text=k=>$(k).textContent
  const transform=(m,p)=>[0,1,2,3].map(i=>p.reduce((a,v,j)=>a+m[i+4*j]*v,0))
  const [w,h]=s.size
  function project(p){
    const [x,y,,q]=transform(s.projection,transform(s.camera,[...p,1]))
    return [(x/q+1)*w/2,(1-y/q)*h/2]
  }
  const rails=s.model.map(({matrix:m,grip:g,rail:r,vertices:v},i)=>{
    const z=[]
    for(let j=0;j<v.length;j+=3)z.push(transform(r,[v[j],v[j+1],v[j+2],1])[2])
    const front=Math.max(...z),rear=Math.min(...z)
    return {travel:m[14],front,rear,depth:front-rear,inside:120-rear,
      alignment:Math.max(Math.abs(m[13]-(183-64*i)),Math.abs(front-120-m[14]),Math.abs(g[14]-146-m[14]),Math.abs(r[13]-m[13])),
      count:z.length}
  })
  const {front}=rails[s.layer],level=183-64*s.layer
  const start=project([154,level,front+(s.pose.side?6:10)])
  const path=$('ticks').getAttribute('d')
  const [ax,ay]=path.match(/-?[\d.]+(?:e[+-]?\d+)?/g).map(Number)
  const markError=Math.hypot(start[0]-ax,start[1]-ay)
  const sideError=s.pose.side?Math.abs(parseFloat(path.split('H')[1])-ax-rails[s.layer].travel*w/2*Math.abs(s.projection[0])):0
  const clip=[]
  for(const selector of ['header','main','aside','h1','#stage','#dimension','#cap','form','.layers','.stats','output','#details','#message','button']){
    for(const el of document.querySelectorAll(selector)){
      const b=el.getBoundingClientRect()
      if(b.left<-.01||b.right>innerWidth+.01||b.height<1||el.scrollWidth>el.clientWidth+1&&el.clientWidth!==0)clip.push([selector,b.left,b.right,b.height,el.scrollWidth,el.clientWidth])
    }
  }
  const overlaps=(a,b)=>{
    const m=a.getBoundingClientRect(),n=b.getBoundingClientRect()
    return m.left<n.right&&m.right>n.left&&m.top<n.bottom&&m.bottom>n.top
  }
  for(const [a,b] of [[$('actual'),$('remaining')],[document.querySelector('h1'),document.querySelector('.stats')],[$('stage'),document.querySelector('aside')],[document.querySelector('.toolbar'),document.querySelector('.hint')],[$('callout'),document.querySelector('.views')],[$('callout'),document.querySelector('.toolbar')]])if(overlaps(a,b))clip.push(a.id+' overlap '+b.id)
  const gl=$('scene').getContext('webgl2')
  const data=new Uint8Array(4*w*h)
  gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,data)
  let colored=0,covered=0,hash=0
  for(let i=0;i<data.length;i+=4){
    if(data[i+3]>235){
      covered++
      if(data[i]>145&&data[i]>data[i+1]*1.75&&data[i]>data[i+2]*2)colored++
    }
    hash=Math.imul(hash^data[i]^data[i+1]<<8^data[i+2]<<16^data[i+3]<<24,16777619)
  }
  return {x:s.x,actual:s.actual,remaining:s.remaining,pose:s.pose,layer:s.layer,selection:s.selection,rails,markError,sideError,
    plane:$('dimension').style.display,path,cap:text('cap'),length:text('length'),remainingText:text('remaining'),actualText:text('actual'),
    input:$('x').value,detail:text('details'),message:text('message'),error:text('error'),selected:document.querySelector('[data-i][aria-pressed=true]').dataset.i,
    clip,overflow:document.documentElement.scrollWidth-innerWidth,size:[w,h],colored,covered,hash,glError:s.gl||gl.getError()}
}
