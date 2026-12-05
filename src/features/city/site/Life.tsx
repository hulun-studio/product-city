import { createPortal, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Color, Group, InstancedMesh, Object3D, Vector3 } from 'three'
import { BuiltModel, Model, type MaterialName } from '../geometry'
import { mobilityTrack, tinyCar } from '../buildings/designs'
import { buildingSites } from '../layout'
import { approaches, edgeWalk, promenade } from './paths'

const colors=['#b95681','#27878b','#e08458','#8270ca','#f0c04c','#5565a4','#cf6263']
const faces=['#ffe0aa','#dca07b','#ae775e']
const paths=[promenade,edgeWalk,...approaches]
const pathLengths=paths.map(path=>path.getLength())
const people=[
  [0,.03,1.6,.62],[0,.19,1.65,-.45],[0,.52,1.78,.53],[0,.71,1.53,-.5],
  [1,.17,1.35,.31],[2,.25,1.34,.22],[3,.4,1.63,.28],[4,.37,1.53,-.14],
  [7,.22,1.37,-.26],[8,.59,1.15,.32],[9,.31,1.4,0],[10,.45,1.4,0],
] as const
const puffs=[[-1.16,0,0,1.12,.49,.76],[0,.29,.08,1.48,.73,1.04],[1.17,-.04,.14,1.05,.48,.72],[-.49,.51,-.15,1.04,.85,.84],[.58,.38,-.29,1.07,.66,.94],[-.48,-.29,.29,1.29,.36,.61]]
const clouds=[[-87,-12,-37,6.6],[-68,-23,43,6.6],[61,-31,59,9.1],[103,-39,8,8.7],[-110,-29,43,7.3],[67,1,-65,7.1],[-46,2,-74,6.6],[105,-14,-72,5.6],[-108,-33,-18,10.6],[25,-53,66,9.8],[11,-44,27,10.7],[-71,-37,-72,12.5],[128,-38,68,11.0]]
const trees=[[-62,3,1.45,'peach'],[-37,-42,1.43,'pink'],[33,46,1.40,'yellow'],[61,-12,1.28,'lime'],[37,-42,1.15,'deepGreen']] as const
const flags=[[-32,23,.3],[-16,-17,.6],[19,17,-.27],[32,-13,.2],[58,33,-.18]]

const set = (mesh:InstancedMesh, object:Object3D, i:number, pos:number[], scale:number[], rotation=[0,0,0])=>{
  object.position.set(pos[0],pos[1],pos[2]); object.scale.set(scale[0],scale[1],scale[2]); object.rotation.set(rotation[0],rotation[1],rotation[2]); object.updateMatrix()
  mesh.setMatrixAt(i,object.matrix)
}

function carOrange(m: Model) {tinyCar(m,'coral')}
function carCream(m: Model) {tinyCar(m,'ivory')}

function canopy(color: MaterialName) {
  return (m:Model)=>{
    m.ellipsoid(color,[.36,.71,0],[1.91,1.4,1.51],1,[.09,.25,.17])
    m.ellipsoid(color,[-1,.45,.22],[1.1,1.01,1.05],1,[.23,.54,.24])
    m.ellipsoid(color,[1.41,.39,-.1],[1.01,.96,.98],1,[.1,.9,.3])
  }
}

function flagShape(m:Model) {
  m.quad('cream',[.01,0,0],[1.76,.13,.15],[1.77,1.24,.07],[.01,1.06,0])
  m.triangle('coral',[.57,.27,.10],[1.36,.65,.13],[.54,.9,.08])
}

function poles(m:Model) {
  for(const [x,z] of flags) {
    m.cylinder('wood',x,1.73,z,.095,3.42,8)
    m.ellipsoid('gold',[x,3.45,z],[.18,.18,.18],1)
  }
  for(const [x,z,s] of trees) {
    m.beam('bark',[x,0,z],[x+.32*s,2.4*s,z],.46*s)
    m.beam('bark',[x+.21*s,1.4*s,z],[x-.68*s,2.32*s,z+.32*s],.26*s)
  }
}

export function Life({reduced,lowQuality}:{reduced:boolean;lowQuality:boolean}) {
  const invalidation=useThree(state=>state.invalidate)
  const sky=useThree(state=>state.scene)
  const elapsed=useRef(3)
  const lastPose=useRef<number|null>(null)
  const cloudRef=useRef<InstancedMesh>(null), body=useRef<InstancedMesh>(null), head=useRef<InstancedMesh>(null), legs=useRef<InstancedMesh>(null), shade=useRef<InstancedMesh>(null)
  const birdBodies=useRef<InstancedMesh>(null), wings=useRef<InstancedMesh>(null), glow=useRef<InstancedMesh>(null)
  const carA=useRef<Group>(null),carB=useRef<Group>(null)
  const treeRefs=useRef<(Group|null)[]>([]), flagRefs=useRef<(Group|null)[]>([])
  const matrix=useMemo(()=>new Object3D(),[])
  const p=useMemo(()=>new Vector3(),[]), tangent=useMemo(()=>new Vector3(),[])
  const treeModels=useMemo(()=>trees.map(([, , ,c])=>canopy(c)),[])
  const n=lowQuality?9:people.length, cloudCount=lowQuality?10:clouds.length, puffCount=lowQuality?4:puffs.length, birds=lowQuality?3:5

  useEffect(()=>{
    if(reduced) return
    let timer:number|undefined
    const sync=()=>{
      if(timer!==undefined) window.clearInterval(timer)
      timer=undefined
      if(document.hidden) return
      invalidation()
      timer=window.setInterval(invalidation,lowQuality?58:34)
    }
    sync()
    document.addEventListener('visibilitychange',sync)
    return ()=>{
      document.removeEventListener('visibilitychange',sync)
      if(timer!==undefined) window.clearInterval(timer)
    }
  },[invalidation,lowQuality,reduced])

  useEffect(()=>{
    lastPose.current=null
    const color=new Color()
    for(let i=0;i<n;i++) {
      body.current?.setColorAt(i,color.set(colors[i%colors.length]))
      head.current?.setColorAt(i,color.set(faces[i%faces.length]))
    }
    if(body.current?.instanceColor) body.current.instanceColor.needsUpdate=true
    if(head.current?.instanceColor) head.current.instanceColor.needsUpdate=true
    for(let i=0;i<cloudCount;i++) for(let j=0;j<puffCount;j++) {
      const tint=(i%4===0||i===5)?'#c3d6f5':i%3===0?'#dce6fa':'#f7f6ff'
      cloudRef.current?.setColorAt(i*puffCount+j,color.set(tint))
    }
    if(cloudRef.current?.instanceColor) cloudRef.current.instanceColor.needsUpdate=true
    invalidation()
  },[invalidation,n,cloudCount,puffCount,birds])

  useFrame((_, delta)=>{
    if(!cloudRef.current||!head.current||!body.current||!legs.current||!shade.current||!birdBodies.current||!wings.current||!glow.current) return
    if(!reduced && !document.hidden && delta<.25) elapsed.current+=delta
    const t=elapsed.current
    if(lastPose.current===t) return
    lastPose.current=t
    for(let i=0;i<cloudCount;i++) {
      const [x,y,z,s]=clouds[i]
      const phase=t*(.024+i%5*.008)+i*1.68
      const dx=(3+i%3*.85)*Math.sin(phase), dy=.9*Math.cos(phase+i), dz=2.1*Math.cos(phase)
      for(let j=0;j<puffCount;j++) {
        const [px,py,pz,w,h,d]=puffs[j]
        const spread=.77+(i%5)*.105
        set(cloudRef.current,matrix,i*puffCount+j,[x+dx+px*s*spread,y+dy+py*s,z+dz+pz*s],[w*s*spread,h*s*(.71+(i%3)*.12),d*s])
      }
    }
    for(let i=0;i<n;i++) {
      const [pathIndex,offset,speed,lane]=people[i]
      const curve=paths[pathIndex]
      const closed=pathIndex===0
      const cycle=(t*speed/pathLengths[pathIndex]+offset)%1
      const stopped=!closed && (cycle>.42&&cycle<.58 || cycle>.94)
      const journey=closed?cycle:cycle<.42?cycle/.42:cycle<.58?1:cycle<.94?(1-(cycle-.58)/.36):0
      curve.getPointAt(journey,p); curve.getTangentAt(Math.min(.995,Math.max(.005,journey)),tangent)
      const x=p.x+tangent.z*lane,z=p.z-tangent.x*lane
      const turn=closed?0:cycle<.42?0:cycle<.58?(cycle-.42)/.16:cycle<.94?1:1+(cycle-.94)/.06
      const heading=Math.atan2(tangent.x,tangent.z)+Math.PI*turn
      const step=stopped?0:Math.sin(t*6.1+i*1.2)*.30
      const bob=stopped?0:Math.abs(step)*.13
      set(body.current,matrix,i,[x,1.02+bob,z],[.38,.51,.27],[step*.12,heading,0])
      set(head.current,matrix,i,[x,1.79+bob,z],[.326,.343,.322],[0,heading,0])
      set(shade.current,matrix,i,[x+.15,.123,z-.04],[.54,.025,.31],[0,heading,0])
      for(const j of [0,1]) {
        const side=(j?1:-1)*.17
        set(legs.current,matrix,i*2+j,[x+Math.cos(heading)*side,.39,z-Math.sin(heading)*side],[.122,.345,.13],[step*(j?1:-1),heading,0])
      }
    }
    for(let i=0;i<birds;i++) {
      const phase=t*.12+i*1.48, x=Math.cos(phase)*(59+i*4), z=Math.sin(phase)*(46+i*.64)-7, y=17+i*3.2+1.4*Math.sin(phase*1.71)
      const heading=Math.atan2(Math.cos(phase),-Math.sin(phase))
      set(birdBodies.current,matrix,i,[x,y,z],[.44,.31,.72],[0,heading,0])
      for(const side of [-1,1]) {
        const flap=Math.sin(t*5.5+i*.83)*.62
        set(wings.current,matrix,i*2+(side===1?1:0),[x+Math.cos(heading)*side*.60,y+Math.sin(flap)*.39,z-Math.sin(heading)*side*.60],[.93,.12,.26],[0,heading,side*flap])
      }
    }
    for(let i=0;i<18;i++) {
      const phi=i*2.39996, r=31+(i%7)*5.8, s=.085+.095*(.5+.5*Math.cos(t*1.14+i))
      set(glow.current,matrix,i,[Math.cos(phi)*r+.65*Math.cos(t*.34+i),1.6+(i%4)*1.5+.36*Math.sin(t*.61+i),Math.sin(phi)*r*.74],[s,s,s])
    }
    for(const mesh of [cloudRef.current,head.current,body.current,legs.current,shade.current,birdBodies.current,wings.current,glow.current]) mesh.instanceMatrix.needsUpdate=true
    for(const [i,ref] of [carA,carB].entries()) if(ref.current) {
      const u=i*2.85+t*.255
      const {x,z,rx,rz}=mobilityTrack
      ref.current.position.set(x+Math.cos(u)*rx,.46,z+Math.sin(u)*rz)
      ref.current.rotation.y=-Math.atan2(Math.cos(u)*rz,-Math.sin(u)*rx)
    }
    for(const [i,tree] of treeRefs.current.entries()) if(tree) {tree.rotation.z=Math.sin(t*.86+i*.71)*.047;tree.rotation.x=Math.cos(t*.7+i)*.04}
    for(const [i,flag] of flagRefs.current.entries()) if(flag) {flag.rotation.y=flags[i][2]+Math.sin(t*1.32+i*.83)*.23;flag.rotation.x=Math.sin(t*1.8+i)*.09}
  })

  return <>
    {createPortal(<group name="sky-traffic">
      <instancedMesh ref={cloudRef} args={[undefined,undefined,cloudCount*puffCount]} frustumCulled={false}>
        <sphereGeometry args={[1,lowQuality?10:14,lowQuality?7:9]}/><meshStandardMaterial color="#f2f4ff" emissive="#7d90bd" emissiveIntensity={.19} roughness={1}/>
      </instancedMesh>
      <instancedMesh ref={birdBodies} args={[undefined,undefined,birds]} frustumCulled={false}>
        <icosahedronGeometry args={[1,1]}/><meshStandardMaterial color="#fce7c2"/>
      </instancedMesh>
      <instancedMesh ref={wings} args={[undefined,undefined,birds*2]} frustumCulled={false}>
        <icosahedronGeometry args={[1,0]}/><meshStandardMaterial color="#fff1db"/>
      </instancedMesh>
    </group>,sky)}
    <instancedMesh ref={shade} args={[undefined,undefined,n]} frustumCulled={false}>
      <icosahedronGeometry args={[1,1]}/><meshBasicMaterial color="#6c4666" transparent opacity={.19} depthWrite={false}/>
    </instancedMesh>
    <instancedMesh ref={body} args={[undefined,undefined,n]} frustumCulled={false}>
      <icosahedronGeometry args={[1,1]}/><meshStandardMaterial roughness={.9}/>
    </instancedMesh>
    <instancedMesh ref={head} args={[undefined,undefined,n]} frustumCulled={false}>
      <icosahedronGeometry args={[1,1]}/><meshStandardMaterial roughness={.92}/>
    </instancedMesh>
    <instancedMesh ref={legs} args={[undefined,undefined,n*2]} frustumCulled={false}>
      <cylinderGeometry args={[1,.77,2,7]}/><meshStandardMaterial color="#4e4f77"/>
    </instancedMesh>
    <instancedMesh ref={glow} args={[undefined,undefined,18]} frustumCulled={false}>
      <octahedronGeometry args={[1,0]}/><meshBasicMaterial color="#fff0a6"/>
    </instancedMesh>
    <group position={buildingSites.carpet.position} rotation-y={buildingSites.carpet.rotation}>
      <group ref={carA}><BuiltModel build={carOrange} shadow={false}/></group>
      <group ref={carB}><BuiltModel build={carCream} shadow={false}/></group>
    </group>
    <BuiltModel build={poles}/>
    {trees.map(([x,z,s],i)=><group key={x} position={[x+.32*s,2.35*s,z]} scale={s} ref={group=>{treeRefs.current[i]=group}}><BuiltModel build={treeModels[i]} shadow={false}/></group>)}
    {flags.map(([x,z],i)=><group key={x} position={[x,2.26,z]} ref={group=>{flagRefs.current[i]=group}}><BuiltModel build={flagShape} shadow={false}/></group>)}
  </>
}
