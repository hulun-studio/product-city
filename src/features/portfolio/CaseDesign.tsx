import { createContext, useContext, useRef, useState, type ReactNode } from 'react'
import { asset, figurePreview, type Figure } from '../../content/case-materials'
import type { Project } from '../../content/projects'
import { Icon } from '../../components/Icons'
import './case-design.css'

const PictureContext=createContext<(figure:Figure)=>void>(()=>{})
export type CaseOutline = readonly (readonly [string,string])[]

export function jumpToStudySection(id:string) {
  const section=document.getElementById(id)
  section?.scrollIntoView({block:'start'})
  section?.focus({preventScroll:true})
}

export function CasePictures({children,dialogClassName}:{children:ReactNode;dialogClassName?:string}) {
  const dialog=useRef<HTMLDialogElement>(null)
  const trigger=useRef<HTMLElement|null>(null)
  const [picture,setPicture]=useState<Figure|null>(null)
  return <PictureContext.Provider value={figure=>{
    trigger.current=document.activeElement instanceof HTMLElement ? document.activeElement : null
    setPicture(figure)
    dialog.current?.showModal()
  }}>
    {children}
    <dialog ref={dialog} className={`case-image-dialog study-image-dialog${dialogClassName?` ${dialogClassName}`:''}`} aria-labelledby="study-image-title" onClose={()=>{
      setPicture(null)
      trigger.current?.focus({preventScroll:true})
    }} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close()}}>
      <div><h2 id="study-image-title">{picture?.title}</h2><button type="button" aria-label="关闭放大图" autoFocus onClick={()=>dialog.current?.close()}><Icon name="close"/></button></div>
      {picture && <><img src={asset(picture.path)} alt={picture.alt}/><p>{picture.note} <a href={asset(picture.path)} target="_blank" rel="noreferrer">打开原尺寸</a></p></>}
    </dialog>
  </PictureContext.Provider>
}

export function useCasePictures() { return useContext(PictureContext) }

export function CaseStudy({project,theme,subtitle,cover,meta,outline,children}:{
  project:Project; theme:string; subtitle:string; cover:Figure; meta:string; outline:CaseOutline; children:ReactNode
}) {
  return <CasePictures>
    <div className={`study study--${theme}`}>
      <header className="study-hero">
        <div className="study-intro">
          <p className="study-label">{project.category} <i/> {project.status}</p>
          <h1>{project.title}<small>{subtitle}</small></h1>
          <p>{project.summary}</p>
          <a className="study-action" href={`#${outline[0][0]}`} onClick={event=>{event.preventDefault();jumpToStudySection(outline[0][0])}}>阅读项目 <Icon name="diagonal" size={15}/></a>
        </div>
        <CaseFigure figure={cover} lead/>
      </header>
      <dl className="study-facts">
        <div><dt>我的角色</dt><dd>{project.role}</dd></div><div><dt>项目范围</dt><dd>{meta}</dd></div><div><dt>可核对成果</dt><dd>{project.evidence}</dd></div>
      </dl>
      <div className="study-layout">
        <nav className="study-nav" aria-label="案例目录"><p>案例目录</p>{outline.map(([id,label])=><a key={id} href={`#${id}`} onClick={event=>{event.preventDefault();jumpToStudySection(id)}}>{label}</a>)}</nav>
        <article className="study-article" aria-label={`${project.title}案例正文`}>{children}</article>
      </div>
    </div>
  </CasePictures>
}

export function CaseFigure({figure,lead=false}:{figure:Figure;lead?:boolean}) {
  const open=useCasePictures()
  return <figure className={lead?'study-figure study-figure--lead':'study-figure'}>
    <button type="button" aria-label={`放大${figure.title}`} onClick={()=>open(figure)}><img src={figurePreview(figure)} alt={figure.alt} loading={lead?'eager':'lazy'}/><span><Icon name="plus" size={15}/></span></button>
    <figcaption><strong>{figure.title}</strong><span>{figure.note}</span></figcaption>
  </figure>
}

export function StudySection({id,label,title,children}:{id:string;label:string;title:string;children:ReactNode}) {
  return <section className="study-section" id={id} tabIndex={-1}><p className="study-label">{label}</p><h2>{title}</h2>{children}</section>
}

export function StageList({items}:{items:readonly (readonly [string,string])[]}) {
  return <ol className="study-steps">{items.map(([title,copy],index)=><li key={title}><span>{String(index+1).padStart(2,'0')}</span><div><strong>{title}</strong><p>{copy}</p></div></li>)}</ol>
}
