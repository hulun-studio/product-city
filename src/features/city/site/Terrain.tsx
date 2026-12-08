import { BuiltModel, ellipse, Model, type MaterialName, type PlanPoint } from '../geometry'
import { approaches, edgeWalk, pathway, promenade, ribbon } from './paths'
import { buildingSites, type Point } from '../layout'

const angle = (i: number, count: number) => i*Math.PI*2/count
function perimeter(size: number, x: number, z: number, phase: number, count: number): PlanPoint[] {
  return Array.from({length:count},(_,i)=>{
    const t=angle(i,count)
    const shape=1+.091*Math.sin(3*t+.17+phase)+.062*Math.cos(5*t-1.38)+.031*Math.sin(8*t+.4)
    return [x+Math.cos(t)*79*size*shape,z+Math.sin(t)*61*size*shape]
  })
}

function rock(m: Model, x: number, z: number, y: number, scale: number, count: number) {
  const top=perimeter(scale,x,z,0,count)
  const belt=perimeter(scale*.965,x-1*scale,z+2.1*scale,.4,count)
  const shoulder=perimeter(scale*.83,x-1.9*scale,z+7.6*scale,1.17,count)
  const core=perimeter(scale*.49,x-4.3*scale,z+12.7*scale,1.94,count)
  const tip:Point=[x-7.5*scale,y-47.9*scale,z+18.2*scale]
  m.slab('grass',top,y-.15*scale,.15*scale)
  const palette:MaterialName[]=['stone','periwinkle','mauve','shell','periwinkle','stone','slate','mauve']
  const point=(r:PlanPoint[],i:number,h:number,wobble=0):Point=>[r[i][0],y+(h+Math.sin(i*2.1)*wobble)*scale,r[i][1]]
  for(let i=0;i<count;i++) {
    const j=(i+1)%count
    const a=point(top,i,-.13), b=point(top,j,-.13)
    const c=point(belt,j,-4.1,1.0), d=point(belt,i,-4.1,1.0)
    const e=point(shoulder,i,-14.9,2.9), f=point(shoulder,j,-14.9,2.9)
    const g=point(core,i,-23.7,2.94), h=point(core,j,-23.7,2.94)
    m.triangle(i%4?'moss':'lime',a,b,c); m.triangle(i%6?'grass':'meadow',a,c,d)
    m.triangle(palette[i%8],d,c,e); m.triangle(palette[(i+3)%8],c,f,e)
    m.triangle(palette[(i+4)%8],e,f,h); m.triangle(palette[(i+5)%8],e,h,g)
    m.triangle(i%5===0?'dusk':i%3?'slate':'mauve',g,h,tip)
  }
}

function trail(m:Model, curve:ReturnType<typeof pathway>, width:number, closed=false) {
  const [outer,inner]=ribbon(curve,width,closed?110:35)
  for(let i=0;i<outer.length-1;i++) {
    const a=outer[i], b=outer[i+1], c=inner[i+1], d=inner[i]
    m.quad('path',[a[0],.09,a[1]],[d[0],.09,d[1]],[c[0],.09,c[1]],[b[0],.09,b[1]])
  }
}

function garden(m:Model,x:number,z:number,rx:number,rz:number,color:MaterialName) {
  m.slab(color,ellipse(rx,rz,x,z,0,Math.PI*2,36),.008,.028,[ellipse(rx*.78,rz*.71,x,z,0,Math.PI*2,32)])
}

function tree(m:Model,x:number,z:number,s:number,color:MaterialName,kind:number) {
  const stem:Point=[x+s*.52,2.05*s,z-s*.29]
  m.beam('bark',[x,0,z],stem,.49*s)
  m.beam('bark',[x+s*.29,1.02*s,z-s*.15],[x-s*.78,1.87*s,z+s*.51],.27*s)
  if(kind===0) {
    m.ellipsoid(color,[x+s*.33,2.79*s,z-s*.24],[2.02*s,1.5*s,1.66*s],1,[.1,x,.12])
    m.ellipsoid(color,[x-s*.87,2.35*s,z+s*.38],[1.2*s,1.08*s,1.1*s],1,[.23,z,.44])
    m.ellipsoid(color,[x+s*1.30,2.39*s,z+s*.33],[1.23*s,.96*s,1.04*s],1,[.33,z,.12])
  } else if(kind===1) {
    for(let i=0;i<3;i++) m.cylinder(i===0?color:'deepGreen',x,1.8*s+i*s*.83,z,.055,1.75*s,7,(1.75-i*.29)*s)
  } else {
    m.ellipsoid(color,[x+s*.52,3.02*s,z-s*.29],[1.18*s,1.73*s,1.21*s],1,[.25,x,-.22])
    m.ellipsoid(color,[x-s*.58,2.27*s,z+s*.31],[1.02*s,.95*s,.9*s],1,[.17,z,.38])
  }
}

function bench(m:Model,x:number,z:number,theta:number) {
  m.roundBox('wood',x,.32,z,3.35,.24,.94,.18,theta)
  for(const sign of [-1,1]) m.box('bark',x+sign*Math.cos(theta)*1.17,.18,z-sign*Math.sin(theta)*1.17,.34,.37,.46,theta)
  m.roundBox('coral',x-Math.sin(theta)*.34,.72,z-Math.cos(theta)*.34,3.38,.24,.29,.11,theta)
}

function lantern(m:Model,x:number,z:number) {
  m.cylinder('wood',x,1.39,z,.111,2.75,8)
  m.beam('wood',[x,2.68,z],[x+.69,2.68,z],.13)
  m.sculpt('gold',[[0,0],[.77,0],[1,.35],[.85,.72],[.57,.94],[0,.98]],[x+.59,2.08,z],[.32,.61,.32],undefined,10)
  m.ellipsoid('ivory',[x+.59,2.35,z],[.23,.28,.23],0)
}

const trees: [number,number,number,MaterialName,number][] = [
  [-66,-1,1.65,'deepGreen',0],[-61,-9,1.08,'lime',2],[-65,15,1.1,'peach',2],[-61,24,1.12,'leaf',1],[-55,28,1.53,'pink',0],[-47,34,.98,'lime',2],[-38,40,1.22,'deepGreen',2],[-29,43,1.09,'coral',2],[-24,54,1.30,'leaf',0],[-9,57,.92,'moss',1],
  [14,53,1.02,'yellow',0],[22,52,1.14,'pink',2],[30,46,1.35,'moss',1],[42,42,1.32,'deepGreen',0],[53,40,.87,'lime',2],[65,30,1.59,'peach',0],[66,20,1.04,'leaf',1],[71,11,1.32,'deepGreen',2],[64,1,1.14,'lime',0],[60,-8,.98,'coral',2],
  [60,-23,1.35,'pink',0],[57,-31,.94,'deepGreen',1],[42,-36,1.14,'leaf',2],[33,-43,1.45,'moss',0],[23,-45,.88,'lime',1],[19,-52,1.35,'deepGreen',0],[-12,-51,1.13,'yellow',2],[-21,-45,1.54,'deepGreen',0],[-34,-45,1.03,'leaf',1],[-50,-36,1.22,'pink',0],[-57,-28,1.14,'lime',2],
  [-20,29,1.02,'yellow',0],[-21,-2,.91,'lime',2],[-13,-14,1.01,'moss',1],[16,-12,1.01,'pink',2],[20,10,.92,'teal',0],[27,32,.84,'yellow',1],[-33,-3,1.11,'peach',0],
]

function ground(m:Model) {
  rock(m,0,0,0,1,50)
  for(const [x,z,rx,rz,c] of [[-49,31,11,5,'moss'],[-32,43,10,5,'lime'],[47,36,13,5,'meadow'],[60,1,8,10,'lime'],[24,-36,9,6,'moss'],[-20,-39,7,6,'lime'],[6,10,14,10,'meadow'],[-38,-2,8,10,'moss']] as [number,number,number,number,MaterialName][]) garden(m,x,z,rx,rz,c)
  trail(m,promenade,4.27,true)
  for(const approach of approaches) trail(m,approach,2.65)
  trail(m,edgeWalk,2.45)
  trail(m,pathway([[-36.5,28.1],[-35.8,29.5],[-34,32.2]]),1.25)
  for(const [x,z,a] of [[-55,28,.55],[-58,11,1.2],[-20,20,.17],[16,15,1.37],[26,-12,.76],[10,-19,.1],[59,10,1.33]]) bench(m,x,z,a)
  for(const [x,z] of [[-26,-17],[-9,-21],[14,-18],[26,-6],[29,6],[16,18],[-7,22],[-22,17],[-29,8],[-38,28],[-53,28],[56,34]]) lantern(m,x,z)
  for(const [x,z,s,c,k] of trees) tree(m,x,z,s,c,k)
  for(const [x,z,turn] of [[-39,33,.3],[-48,38,-.35],[-65,17,.45],[30,33,.13],[57,32,-.44],[61,-11,.2],[-24,-40,-.6],[30,-31,.47]]) {
    m.ellipsoid('leaf',[x,.46,z],[2.37,.67,1.21],1,[0,turn,0])
    m.ellipsoid('lime',[x+.81,.36,z+.85],[1.34,.49,.79],1,[0,turn+.2,0])
    for(let i=0;i<7;i++) {
      const t=i*2.4
      m.ellipsoid(i%2?'pink':'yellow',[x+Math.cos(t)*(.84+i*.19),.38+(i%3)*.12,z+Math.sin(t)*(.83+i*.15)+1],[.26,.22,.24],0)
    }
  }
  const { 'dustling-town': atelier, ...existingSites }=buildingSites
  const plots=Object.values(existingSites)
  let seed=41
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  for(let i=0;i<290;i++) {
    const x=(random()-.5)*146, z=(random()-.5)*108
    if((x/71)**2+(z/54)**2>.94 || plots.some(p=>Math.abs(p.position[0]-x)<p.footprint[0]*.52 && Math.abs(p.position[2]-z)<p.footprint[1]*.53)) continue
    if(promenade.getPoints(55).some(p=>Math.hypot(p.x-x,p.z-z)<3.1)) continue
    const c=(['cream','yellow','pink','ivory','coral'] as const)[i%5]
    const s=.21+random()*.27
    // Exclude the new lot after sampling so the rest of the island keeps its planting.
    if(Math.abs(atelier.position[0]-x)<5.7 && Math.abs(atelier.position[2]-z)<4.2) continue
    m.ellipsoid('deepGreen',[x,s*.46,z],[s*.45,s*.60,s*.45],0)
    m.ellipsoid(c,[x,s*1.35,z],[s*.72,s*.42,s*.68],0,[.36,.18,.25])
    if(i%7===0) m.ellipsoid('moss',[x+.8,.42,z-.27],[1.02,.49,.68],0)
  }
}

export function Terrain() {
  return <BuiltModel build={ground}/>
}
