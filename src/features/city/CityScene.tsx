import { OrbitControls, useGLTF } from '@react-three/drei'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, type ComponentRef, type RefObject } from 'react'
import { Color, DirectionalLight, Group, Matrix4, Object3D, OrthographicCamera, Vector3 } from 'three'
import { projects } from '../../content/projects'
import { RenderBoundary } from '../../components/RenderBoundary'
import { buildingDesigns } from './buildings/designs'
import { BuiltModel, ellipse, type Model } from './geometry'
import { buildingSites, type BuildingSite } from './layout'
import { Terrain } from './site/Terrain'
import { Life } from './site/Life'

export type CameraCommand = { action: 'reset' | 'in' | 'out'; sequence: number }
interface SceneProps {
  selected: string | null
  hovered: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
  command: CameraCommand
  reduced: boolean
  lowQuality: boolean
  autoRotate: boolean
  onReady: () => void
  onFailure: () => void
  pinRef: RefObject<HTMLDivElement | null>
}

type MotionGate = { manipulating: boolean; quietUntil: number }
const idleDelayMs = 5000
const yawPerSecond = -2 * Math.PI / 150

function IslandMotion({island, sun, gate, selected, hovered, reduced, autoRotate, command}: Pick<SceneProps,'selected'|'hovered'|'reduced'|'autoRotate'|'command'> & {
  island: RefObject<Group | null>; sun: RefObject<DirectionalLight | null>; gate: RefObject<MotionGate>
}) {
  const speed=useRef(0)
  const inverseStep=useMemo(()=>new Matrix4(),[])
  const invalidate=useThree(state=>state.invalidate)
  const blocked=Boolean(selected||hovered)
  const priorBlock=useRef(blocked)
  const priorCommand=useRef(command.sequence)

  useLayoutEffect(()=>{
    if(priorBlock.current && !blocked) gate.current.quietUntil=performance.now()+idleDelayMs
    priorBlock.current=blocked
    if(priorCommand.current!==command.sequence) gate.current.quietUntil=performance.now()+idleDelayMs
    priorCommand.current=command.sequence
    invalidate()
  },[blocked,command.sequence,gate,invalidate])

  useFrame(({gl}, dt)=>{
    const world=island.current
    if(!world) return
    const active=autoRotate && !reduced && !blocked && !gate.current.manipulating && performance.now()>=gate.current.quietUntil && !document.hidden
    if(!active) speed.current=0
    else if(dt<.25) speed.current+=(yawPerSecond-speed.current)*(1-Math.exp(-dt*4.8))
    const step=active&&dt<.25 ? speed.current*dt : 0
    if(step) {
      world.rotation.y=(world.rotation.y+step)%(Math.PI*2)
      world.updateMatrixWorld(true)
      // Light, casters and receivers share the island transform. Remap the cached shadow projection.
      sun.current?.shadow.matrix.multiply(inverseStep.makeRotationY(-step))
    }
    gl.domElement.dataset.islandYaw=world.rotation.y.toFixed(5)
    gl.domElement.dataset.autoRotation=active?'running':'paused'
  },-3)
  return null
}

function Glb({ file }: { file: string }) {
  const { scene } = useGLTF(`${import.meta.env.BASE_URL}models/${file}`, `${import.meta.env.BASE_URL}models/draco/`)
  const {gl,invalidate}=useThree()
  const instance = useMemo(() => scene.clone(true), [scene])
  useLayoutEffect(() => {
    instance.traverse(object => { object.castShadow = true; object.receiveShadow = true })
    gl.shadowMap.needsUpdate=true
    invalidate()
  }, [gl,instance,invalidate])
  return <primitive object={instance} dispose={null} />
}

function Building({ id, site, highlighted, onHover, onSelect }: {
  id: string; site: BuildingSite; highlighted: boolean
  onHover: SceneProps['onHover']; onSelect: SceneProps['onSelect']
}) {
  const [width,depth]=site.footprint
  const proxyHeight=site.height
  const plan = useMemo(() => (model: Model) => model.slab('ivory',ellipse(width*.56,depth*.55),.075,.035,[ellipse(width*.545,depth*.526)]),[width,depth])
  const pick = (event: ThreeEvent<MouseEvent>) => { if(event.delta < 5) {event.stopPropagation(); onSelect(id)} }
  const original = <BuiltModel build={buildingDesigns[id]} />
  return <>
    <group position={site.position} rotation-y={site.rotation ?? 0}>
      {site.model ? <RenderBoundary fallback={original}><Suspense fallback={original}><Glb file={site.model} /></Suspense></RenderBoundary> : original}
      {highlighted && <BuiltModel build={plan} shadow={false} />}
      <mesh position={[0,proxyHeight/2+.1,0]} onPointerOver={event=>{event.stopPropagation(); onHover(id)}} onPointerOut={()=>onHover(null)} onClick={pick}>
        <boxGeometry args={[width,proxyHeight,depth]}/><meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>
    </group>
  </>
}

function ProjectMarker({id, pinRef, island}: {id:string|null; pinRef:SceneProps['pinRef']; island:RefObject<Group|null>}) {
  const point=useMemo(()=>new Vector3(),[])
  const invalidate=useThree(state=>state.invalidate)
  useLayoutEffect(()=>{invalidate()},[id,invalidate])
  useFrame(({camera,size})=>{
    if(!pinRef.current) return
    if(!id) {pinRef.current.style.visibility='hidden';return}
    point.set(...buildingSites[id].anchor)
    island.current?.localToWorld(point)
    point.project(camera)
    const x=(point.x+1)*size.width/2, y=(1-point.y)*size.height/2
    pinRef.current.style.visibility=Math.abs(point.x)<.91 && Math.abs(point.y)<.88?'visible':'hidden'
    pinRef.current.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`
  })
  return null
}

const viewDirection = new Vector3(79, 96, 190).normalize()
const viewRight = new Vector3().crossVectors(new Vector3(0,1,0),viewDirection).normalize()
const viewUp = new Vector3().crossVectors(viewDirection,viewRight).normalize()

function CameraRig({selected, command, reduced, island, gate}: Pick<SceneProps,'selected'|'command'|'reduced'> & {
  island:RefObject<Group|null>; gate:RefObject<MotionGate>
}) {
  const controls=useRef<ComponentRef<typeof OrbitControls>>(null)
  const {camera, size, invalidate}=useThree()
  const orthographic=camera as OrthographicCamera
  const flight=useRef<{position:Vector3; target:Vector3; zoom:number}|null>(null)
  const lastCommand=useRef(command.sequence)
  const initial=useRef(true)
  const fit=useCallback((id: string|null)=>{
    const narrow=size.width < 720
    const ratio=size.width/Math.max(1,size.height)
    const site=id?buildingSites[id]:undefined
    const aim=site ? new Vector3(...site.focus) : new Vector3(0,-12,0)
    if(site) island.current?.localToWorld(aim)
    const width=site ? Math.max(site.width,site.width*.53*ratio) : Math.max(narrow?178:207,(narrow?121:137)*ratio)
    if(site) {
      if(narrow) aim.addScaledVector(viewUp,-width/ratio*.18)
      else aim.addScaledVector(viewRight,width*.116)
    } else if(!narrow) aim.addScaledVector(viewRight,-width*.028).addScaledVector(viewUp,-width/ratio*.012)
    const direction=site ? new Vector3(86,75,167).normalize() : viewDirection
    return { position:aim.clone().addScaledVector(direction,238), target:aim, zoom:size.width/width }
  },[island,size.width,size.height])
  useLayoutEffect(()=>{
    if(!controls.current) return
    const next=fit(selected)
    if(initial.current || reduced) {
      camera.position.copy(next.position); controls.current.target.copy(next.target)
      orthographic.zoom=next.zoom; orthographic.updateProjectionMatrix(); controls.current.update()
      initial.current=false
    } else flight.current=next
    invalidate()
  },[camera,fit,invalidate,orthographic,reduced,selected])
  useLayoutEffect(()=>{
    if(lastCommand.current===command.sequence || !controls.current) return
    lastCommand.current=command.sequence
    const next=command.action==='reset' ? fit(null) : {
      position:camera.position.clone(), target:controls.current.target.clone(),
      zoom:Math.max(size.width/460,Math.min(size.width/38,orthographic.zoom*(command.action==='in'?1.29:1/1.29))),
    }
    if(reduced) {
      camera.position.copy(next.position); controls.current.target.copy(next.target)
      orthographic.zoom=next.zoom; orthographic.updateProjectionMatrix(); controls.current.update(); flight.current=null
    } else flight.current=next
    invalidate()
  },[command,camera,fit,invalidate,orthographic,reduced,size.width])
  useFrame((_,dt)=>{
    if(!flight.current || !controls.current) return
    const {position,target,zoom}=flight.current
    const done=camera.position.distanceTo(position)<.035 && controls.current.target.distanceTo(target)<.035 && Math.abs(orthographic.zoom-zoom)<.001
    const blend=done?1:1-Math.exp(-Math.min(dt,.05)*9.5)
    camera.position.lerp(position,blend); controls.current.target.lerp(target,blend)
    orthographic.zoom+=(zoom-orthographic.zoom)*blend; orthographic.updateProjectionMatrix(); controls.current.update()
    if(done) flight.current=null
    else invalidate()
  })
  const limitTarget=()=>{
    const target=controls.current?.target
    if(!target || target.lengthSq()<=96*96) return
    const correction=target.clone().setLength(95.99).sub(target)
    target.add(correction); camera.position.add(correction)
  }
  return <OrbitControls ref={controls} makeDefault enableDamping={!reduced} dampingFactor={.15} rotateSpeed={.6} zoomSpeed={.78} panSpeed={.73} minPolarAngle={.39} maxPolarAngle={1.37} minZoom={size.width/460} maxZoom={size.width/38} onChange={limitTarget} onStart={()=>{ flight.current=null;gate.current.manipulating=true }} onEnd={()=>{
    gate.current.manipulating=false
    gate.current.quietUntil=performance.now()+idleDelayMs
  }} />
}

function FrameStatus({ onReady, onFailure }: Pick<SceneProps,'onReady'|'onFailure'>) {
  const gl=useThree(state=>state.gl)
  const marked=useRef(false)
  const frames=useRef(0)
  const readyFrame=useRef(0)
  useFrame(({camera})=>{
    if(!marked.current) {marked.current=true; readyFrame.current=requestAnimationFrame(onReady)}
    const { calls, triangles } = gl.info.render
    if(calls) {
      gl.domElement.dataset.drawCalls=String(calls)
      gl.domElement.dataset.triangles=String(triangles)
    }
    gl.domElement.dataset.camera=[camera.position.x,camera.position.y,camera.position.z].map(v=>v.toFixed(1)).join(',')
    gl.domElement.dataset.zoom=(camera as OrthographicCamera).zoom.toFixed(3)
    gl.domElement.dataset.renderedFrames=String(++frames.current)
  })
  useEffect(()=>{
    const lost=(event:Event)=>{event.preventDefault(); onFailure()}
    gl.domElement.addEventListener('webglcontextlost',lost)
    return ()=>{
      cancelAnimationFrame(readyFrame.current)
      gl.domElement.removeEventListener('webglcontextlost',lost)
    }
  },[gl,onFailure])
  return null
}

export default function CityScene(props: SceneProps) {
  const island=useRef<Group>(null)
  const sun=useRef<DirectionalLight>(null)
  const gate=useRef<MotionGate>({manipulating:false,quietUntil:0})
  const lightTarget=useMemo(()=>{const target=new Object3D(); target.position.set(0,0,-6);return target},[])
  return <RenderBoundary onError={props.onFailure}>
    <Canvas shadows dpr={[1,props.lowQuality?1:1.42]} orthographic frameloop="demand" gl={{alpha:true,antialias:true,powerPreference:'high-performance'}} camera={{position:[79,109,190],near:.5,far:620,zoom:5}} onCreated={({gl})=>{gl.toneMappingExposure=.96;gl.shadowMap.autoUpdate=false;gl.shadowMap.needsUpdate=true}} onPointerMissed={()=>props.onHover(null)}>
      <hemisphereLight color={new Color('#f1f5ff')} groundColor={new Color('#7d72bb')} intensity={2.02}/>
      <group ref={island}>
        <primitive object={lightTarget}/>
        <directionalLight ref={sun} target={lightTarget} position={[-80,122,55]} intensity={2.48} color="#ffe7c7" castShadow shadow-mapSize={props.lowQuality?1024:2048} shadow-camera-left={-102} shadow-camera-right={102} shadow-camera-top={87} shadow-camera-bottom={-90} shadow-camera-far={270} shadow-normalBias={.17} shadow-bias={-.00016} shadow-radius={3}/>
        <Terrain/><Life reduced={props.reduced} lowQuality={props.lowQuality}/>
        {projects.map(project=><Building key={project.id} id={project.id} site={buildingSites[project.id]} highlighted={props.hovered===project.id || props.selected===project.id} onHover={props.onHover} onSelect={props.onSelect}/>)}
      </group>
      <IslandMotion {...props} island={island} sun={sun} gate={gate}/><CameraRig {...props} island={island} gate={gate}/><ProjectMarker id={props.hovered??props.selected} pinRef={props.pinRef} island={island}/><FrameStatus onReady={props.onReady} onFailure={props.onFailure}/>
    </Canvas>
  </RenderBoundary>
}
