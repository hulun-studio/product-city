import { lazy, Suspense, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { Icon } from '../../components/Icons'
import { projectById } from '../../content/projects'
import { shareUrl } from '../../content/site'
import { PortfolioFooter } from './Portfolio'

const CarPet = lazy(() => import('./CarPetStory').then(module=>({default:module.CarPetStory})))
const ProjectStory = lazy(() => import('./ProjectStories').then(module=>({default:module.ProjectStory})))
const DustlingTown = lazy(() => import('./DustlingTownStory').then(module=>({default:module.DustlingTownStory})))

export function CasePage() {
  const {id}=useParams()
  const project=projectById[id??'']
  if(!project || project.id==='about') return <main id="content" className="editorial page-message"><h1>找不到这个案例</h1><Link className="text-action" to="/work">浏览项目索引 <Icon name="back"/></Link></main>
  return <CaseContent key={project.id} id={project.id} />
}

function CaseContent({id}:{id:string}) {
  const location=useLocation()
  const [copyStatus,setCopyStatus]=useState<'idle'|'copied'|'manual'>('idle')
  const project=projectById[id]!
  const from=typeof location.state?.from==='string' && location.state.from.startsWith('/city') ? location.state.from : '/work'
  const url=shareUrl(location.pathname)

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('manual')
    }
  }

  return <main className="editorial case-page" id="content">
    <div className="case-top"><Link className="text-action" to={from}><Icon name="back" size={17}/>{from.startsWith('/city')?'返回浮岛':'返回作品集'}</Link><button type="button" className="text-action" onClick={copy}><Icon name="copy" size={17}/>{copyStatus==='copied'?'链接已复制':'复制案例链接'}</button></div>
    {copyStatus==='manual' && <label className="share-fallback">长按或选中复制链接<input value={url} readOnly autoFocus onFocus={event=>event.currentTarget.select()}/></label>}
    <span className="sr-only" role="status">{copyStatus==='copied'?'链接已复制':''}</span>
    <Suspense fallback={<h1 className="case-loading">{project.title}</h1>}>
      {id==='carpet' ? <CarPet/> : id==='dustling-town' ? <DustlingTown project={project}/> : <ProjectStory project={project}/>}
    </Suspense>
    <PortfolioFooter/>
  </main>
}
