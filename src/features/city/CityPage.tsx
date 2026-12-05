import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router'
import { Icon } from '../../components/Icons'
import { RenderBoundary } from '../../components/RenderBoundary'
import { caseUrl, projectById, projects } from '../../content/projects'
import type { CameraCommand } from './CityScene'

const Scene = lazy(() => import('./CityScene'))

let webglSupported: boolean | undefined
export function canRenderCity() {
  if(webglSupported !== undefined) return webglSupported
  try {
    const context=document.createElement('canvas').getContext('webgl2')
    webglSupported=Boolean(context)
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch { webglSupported=false }
  return webglSupported
}

export function prefersQuick() {
  const device=navigator as Navigator & {deviceMemory?:number; connection?:{saveData?:boolean}}
  return matchMedia('(max-width: 760px), (pointer: coarse)').matches || Boolean(device.connection?.saveData || (device.deviceMemory && device.deviceMemory<=4) || navigator.hardwareConcurrency<=4)
}

export function CityPage() {
  const [params]=useSearchParams()
  const { pathname, search }=useLocation()
  const navigate=useNavigate()
  const [hovered,setHovered]=useState<string|null>(null)
  const [ready,setReady]=useState(false)
  const [command,setCommand]=useState<CameraCommand>({action:'reset',sequence:0})
  const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [legend,setLegend]=useState(false)
  const [autoRotate,setAutoRotate]=useState(true)
  const directory=useRef<HTMLDivElement>(null)
  const pinRef=useRef<HTMLDivElement>(null)
  const drawerTitle=useRef<HTMLHeadingElement>(null)
  const trigger=useRef<HTMLElement|null>(null)
  const selected=projectById[params.get('project')??'']
  const pin=projectById[hovered??selected?.id??'']
  const noCity=useCallback(()=>navigate('/work',{replace:true,state:{cityUnavailable:true}}),[navigate])
  const markReady=useCallback(()=>setReady(true),[])

  useEffect(()=>{if(selected) drawerTitle.current?.focus({preventScroll:true})},[selected])

  useEffect(()=>{
    if(!canRenderCity()) noCity()
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>setReduced(media.matches)
    media.addEventListener('change',update)
    return ()=>media.removeEventListener('change',update)
  },[noCity])

  const changeProject=useCallback((id: string|null)=>{
    setHovered(null)
    navigate(id?`/city?project=${id}`:'/city',{replace:true,preventScrollReset:true})
  },[navigate])
  const dismiss=useCallback(()=>{
    changeProject(null)
    requestAnimationFrame(()=>{
      const button=trigger.current??directory.current?.querySelector<HTMLElement>(`[data-project="${selected?.id}"]`)
      button?.focus({preventScroll:true})
    })
  },[changeProject,selected?.id])
  useEffect(()=>{
    const key=(event:KeyboardEvent)=>{
      if(event.key!=='Escape') return
      if(legend) setLegend(false)
      else if(selected) dismiss()
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  },[dismiss,legend,selected])

  const issue=(action: CameraCommand['action'])=>{
    if(action==='reset') changeProject(null)
    setCommand(value=>({action,sequence:value.sequence+1}))
  }

  return <main id="content" className="city-page">
    <section className={`city-stage ${selected?'city-stage--selected':''} ${hovered?'city-stage--hovered':''}`} aria-label="产品浮岛三维地图" data-ready={ready}>
      <div className="scene-layer">
        <RenderBoundary onError={noCity}><Suspense fallback={null}>
          {canRenderCity() && <Scene selected={selected?.id??null} hovered={hovered} onHover={setHovered} onSelect={id=>{trigger.current=null;changeProject(id)}} command={command} reduced={reduced} lowQuality={prefersQuick()} autoRotate={autoRotate} onReady={markReady} onFailure={noCity} pinRef={pinRef}/>}
        </Suspense></RenderBoundary>
      </div>
      <div ref={pinRef} className="map-pin" aria-hidden="true" style={{'--pin-color':pin?.color} as React.CSSProperties}>{pin?.building}</div>
      <div className="city-intro">
        <p className="eyebrow">胡伦 · HU LUN</p>
        <h1>产品浮岛</h1>
        <p className="city-positioning">从设计空间，到设计产品。</p>
        <p className="city-identity">重庆大学建筑学硕士 · 2028 届<br/>AI 产品经理 / 互联网产品经理</p>
        <Link className="city-contact" to="/about">简历与联系方式 <Icon name="diagonal" size={13}/></Link>
      </div>
      {!ready && <p className="scene-loading" role="status">浮岛正在靠近…</p>}
      <div className="map-tools" aria-label="镜头控制">
        {!reduced && <button type="button" onClick={()=>setAutoRotate(enabled=>!enabled)} title={autoRotate?'暂停自动旋转':'恢复自动旋转'} aria-label={autoRotate?'暂停自动旋转':'恢复自动旋转'}><Icon name={autoRotate?'pause':'play'} size={18}/></button>}
        <button type="button" onClick={()=>issue('in')} title="放大" aria-label="放大"><Icon name="plus" size={19}/></button>
        <button type="button" onClick={()=>issue('out')} title="缩小" aria-label="缩小"><Icon name="minus" size={19}/></button>
        <button type="button" onClick={()=>issue('reset')} title="复位镜头" aria-label="复位镜头"><Icon name="reset" size={19}/></button>
      </div>
      <div className="map-help">
        <p className="desktop-hint">拖动旋转 <span/> 滚轮缩放 <span/> 右键平移</p>
        <p className="touch-hint">单指旋转 <span/> 双指缩放与平移</p>
        <button className="legend-toggle" type="button" aria-expanded={legend} aria-controls="map-legend" onClick={()=>setLegend(!legend)}><Icon name="list" size={16}/> 图例</button>
      </div>
      {legend && <aside className="legend-panel" id="map-legend" aria-label="浮岛图例"><strong>浮岛图例</strong><p><i/> 奶油色步道 · 连接各个场所</p><p><i/> 青色环道 · CarPet 试车路线</p><p><i/> 桃色广场 · 关于胡伦</p></aside>}
      {selected && <aside className="project-drawer" aria-labelledby="selected-title" style={{'--accent':selected.color} as React.CSSProperties}>
        <button className="drawer-close" type="button" onClick={dismiss} aria-label="关闭项目摘要"><Icon name="close"/></button>
        <div className="drawer-marker"><i/> {selected.building}</div>
        <p className="eyebrow drawer-english">{selected.english}</p>
        <h2 ref={drawerTitle} id="selected-title" tabIndex={-1}>{selected.title}</h2>
        <p className="drawer-description">{selected.summary}</p>
        <dl><div><dt>项目状态</dt><dd>{selected.status}</dd></div><div><dt>个人角色</dt><dd>{selected.role}</dd></div></dl>
        <div className="drawer-evidence"><strong>关键证据</strong><p>{selected.evidence}</p></div>
        <Link className="action-button" to={caseUrl(selected.id)} state={{from:`${pathname}${search}`}}>{selected.id==='about'?'查看个人介绍':'查看完整案例'}<Icon name="diagonal" size={17}/></Link>
      </aside>}
    </section>
    <section className="city-directory" aria-label="浮岛项目索引">
      <div className="directory-heading"><h2>岛上地点</h2></div>
      <div className="directory-items" ref={directory}>
        {projects.map(project=><button type="button" key={project.id} data-project={project.id} aria-pressed={selected?.id===project.id} onPointerEnter={()=>setHovered(project.id)} onPointerLeave={()=>setHovered(null)} onClick={event=>{trigger.current=event.currentTarget;changeProject(project.id)}} style={{'--accent':project.color} as React.CSSProperties}>
          <i aria-hidden="true"/><strong>{project.building}</strong>
        </button>)}
      </div>
    </section>
  </main>
}
