import { Link, useLocation } from 'react-router'
import { Icon } from '../../components/Icons'
import { caseUrl, projectById, type Project } from '../../content/projects'
import { carpetAsset, carpetFigures } from '../../content/carpet-case'
import { contactEmail, resumeFilename, resumePath } from '../../content/contact'
import { asset, figurePreview, projectCovers } from '../../content/case-materials'
import './portfolio.css'

const featured=['carpet','architecture','renderpilot','dustling-town']
const practice=['fabrication-lab','media']

export function QuickPage() {
  const {state}=useLocation()
  return <main id="content" className="editorial quick-page">
    {state?.cityUnavailable && <p className="fallback-note" role="status">当前浏览器无法打开三维浮岛。你可以在这里浏览全部案例。</p>}
    <section className="quick-intro">
      <div><p className="eyebrow editorial-label"><i/> 胡伦 · HU LUN</p><h1>从设计空间，<br/>到设计产品<span>。</span></h1></div>
      <div className="quick-intro-side"><p>重庆大学建筑学硕士研究生 · 2028 届</p><p>求职方向为 AI 产品经理、互联网产品经理。擅长多角色需求分析、原型设计与方案验证。</p><div><a className="text-action" href={asset(resumePath)} download={resumeFilename}>下载简历 <Icon name="diagonal" size={16}/></a><a className="text-action" href={`mailto:${contactEmail}`}>邮件联系 <Icon name="diagonal" size={16}/></a><Link className="text-action" to="/about">关于我 <Icon name="diagonal" size={16}/></Link></div></div>
    </section>
    <section aria-labelledby="selected-projects" className="selected-work">
      <div className="editorial-rule"><h2 id="selected-projects">精选项目</h2><span>SELECTED WORK</span></div>
      <div className="work-grid">
        {featured.map(id=><WorkCard project={projectById[id]!} key={id}/>)}
      </div>
    </section>
    <section className="work-group" aria-labelledby="product-practice"><div className="editorial-rule"><h2 id="product-practice">补充产品项目</h2><span>PRODUCT PRACTICE</span></div><WorkCard project={projectById['after-gallery']!} compact/></section>
    <section className="work-group" aria-labelledby="more-projects"><div className="editorial-rule"><h2 id="more-projects">跨学科实践</h2><span>FIELDWORK</span></div>
      <div className="work-field-grid">{practice.map(id=><WorkCard project={projectById[id]!} key={id} compact/>)}</div>
    </section>
    <PortfolioFooter/>
  </main>
}

function WorkCard({project,compact=false}:{project:Project;compact?:boolean}) {
  const cover=projectCovers[project.id]
  return <Link className={`work-entry work-entry--${project.id}${compact?' work-entry--compact':''}`} to={caseUrl(project.id)}>
    <figure className={`work-image work-image--${project.id}`}>{project.id==='carpet'
      ? <><img src={carpetAsset('judgment')} alt={carpetFigures[0].alt} width="716" height="748"/><img src={carpetAsset('evidence')} alt={carpetFigures[1].alt} width="716" height="616"/><figcaption>原始 Demo · 模拟场景</figcaption></>
      : cover&&<><img src={figurePreview(cover)} alt={cover.alt} loading={compact||project.id==='dustling-town'?'lazy':'eager'}/><figcaption>{cover.title}</figcaption></>}
    </figure>
    <div className="work-main"><div className="work-meta"><span>{project.tags ? project.status : `${project.category} · ${project.status}`}</span></div><h3>{project.title} <Icon name="diagonal" size={22}/></h3><p>{project.summary}</p>{project.tags&&<ul className="work-tags">{project.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>}<p className="work-role">{project.role}</p></div>
  </Link>
}

export function PortfolioFooter() {
  return <footer className="editorial-footer"><span>PRODUCT CITY <i>·</i> 胡伦</span><Link to="/city">浮岛总览 <Icon name="diagonal" size={14}/></Link></footer>
}
