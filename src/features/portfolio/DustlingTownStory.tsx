import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Icon } from '../../components/Icons'
import { asset, figurePreview, type Figure } from '../../content/case-materials'
import { anchors, carReference, characters, frames, harbor, openingScale, production, promptDimensions, reviewGates, revisions, ruleChecks, worlds, type Revision } from '../../content/dustling-town'
import type { Project } from '../../content/projects'
import { CasePictures, jumpToStudySection, useCasePictures } from './CaseDesign'
import './dustling-town.css'

const chapters=[
  ['dustling-origin','创意起点'], ['dustling-characters','角色设定'], ['dustling-world','微观场景'],
  ['dustling-board','故事板'], ['dustling-workflow','AI 工作流'], ['dustling-revisions','生成修订'],
  ['dustling-reflection','个人贡献'],
] as const
const shotNumbers=Array.from({length:28},(_,index)=>index+1)
const availableShots=shotNumbers.filter(shot=>frames[shot])
const frameTotal=Object.values(frames).reduce((total,shot)=>total+(shot?.length??0),0)
const formatShot=(shot:number)=>String(shot).padStart(2,'0')
const anchorNumbers=new Set<number>(anchors)
const arc=['发现记忆','记忆褪色','白风逼近','寻找与选择','理解放下']

function DustFigure({figure, hero=false, detail=false}:{
  figure:Figure; hero?:boolean; detail?:boolean
}) {
  const open=useCasePictures()
  const [failed,setFailed]=useState(false)
  return <figure className={`dust-figure${hero?' dust-figure--hero':''}${detail?' dust-figure--detail':''}`}>
    <button type="button" className="dust-image-button" aria-label={`放大${figure.title}`} onClick={()=>open(figure)}>
      {failed ? <span className="dust-image-fallback">预览图暂不可用，点击查看大图</span>
      : <img src={figurePreview(figure)} srcSet={hero?`${figurePreview(figure)} 820w, ${asset(figure.path)} 1672w`:undefined} sizes={hero?'(max-width: 760px) 90vw, (max-width: 1300px) 61vw, 855px':undefined} alt={figure.alt} loading={hero?'eager':'lazy'} fetchPriority={hero?'high':undefined} decoding="async" onError={()=>setFailed(true)}/>}
      <span className="dust-image-icon" aria-hidden="true"><Icon name="plus" size={17}/></span>
    </button>
    <figcaption><strong>{figure.title}</strong><span>{figure.note}</span></figcaption>
  </figure>
}

function ChapterNav() {
  const [active,setActive]=useState<string>()
  const nav=useRef<HTMLElement>(null)
  useEffect(()=>{
    if(!('IntersectionObserver' in window)) return
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(entry=>entry.isIntersecting).at(-1)
      if(visible) setActive(visible.target.id)
    },{rootMargin:'-64px 0px -68% 0px'})
    for(const [id] of chapters) {
      const chapter=document.getElementById(id)
      if(chapter) observer.observe(chapter)
    }
    return ()=>observer.disconnect()
  },[])
  useEffect(()=>{
    const bar=nav.current
    const link=bar?.querySelector<HTMLElement>('[aria-current="location"]')
    if(!bar || !link || bar.scrollWidth<=bar.clientWidth) return
    const barRect=bar.getBoundingClientRect()
    const linkRect=link.getBoundingClientRect()
    if(linkRect.left<barRect.left || linkRect.right>barRect.right) {
      bar.scrollLeft+=linkRect.left-barRect.left-(barRect.width-linkRect.width)/2
    }
  },[active])
  return <nav ref={nav} className="dust-nav" aria-label="浮尘小镇案例目录">
    {chapters.map(([id,label])=><a key={id} href={`#${id}`} aria-current={active===id?'location':undefined} onClick={event=>{
      event.preventDefault()
      setActive(id)
      jumpToStudySection(id)
    }}>{label}</a>)}
  </nav>
}

function Chapter({id,label,title,lead,children}:{
  id:string; label:string; title:string; lead?:string; children:ReactNode
}) {
  return <section className="dust-chapter" id={id} tabIndex={-1} aria-labelledby={`${id}-title`}>
    <header className="dust-section-heading">
      <p className="dust-kicker">{label}</p><h2 id={`${id}-title`}>{title}</h2>{lead && <p className="dust-lead">{lead}</p>}
    </header>
    {children}
  </section>
}

function Storyboard() {
  const [selected,setSelected]=useState(1)
  const selectedFrames=frames[selected] ?? []
  const index=availableShots.indexOf(selected)
  return <>
    <ol className="dust-arc" aria-label="故事情绪弧线">{arc.map(beat=><li key={beat}>{beat}</li>)}</ol>
    <div className="dust-board">
      <p className="dust-board-legend"><span>28 镜规划索引</span><span><b>●</b> 叙事锚点 <b>■</b> 有静帧 <b>–</b> 暂缺已编号静帧</span></p>
      <ol className="dust-timeline" aria-label="28 镜故事板索引">
        {shotNumbers.map(shot=>{
          const available=frames[shot]
          const anchor=anchorNumbers.has(shot)
          return <li key={shot} className={anchor?'is-anchor':undefined}>
            {available ? <button type="button" aria-controls="dust-selected-shot" aria-pressed={selected===shot} aria-label={`镜头 ${formatShot(shot)} · ${anchor?'叙事锚点':'已有静帧'}`} onClick={()=>setSelected(shot)}>{formatShot(shot)}<span aria-hidden="true">{anchor?'●':'■'}</span></button>
            : <span className="dust-missing-shot" aria-label={`镜头 ${formatShot(shot)} · 暂无已编号静帧`}>{formatShot(shot)}<span aria-hidden="true">–</span></span>}
          </li>
        })}
      </ol>
      <div className="dust-selected-shot" id="dust-selected-shot" tabIndex={-1}>
        <header className="dust-frame-head">
          <p className="dust-kicker" aria-live="polite">镜头 {formatShot(selected)} · {selectedFrames.length===2?'同镜号双画面':anchorNumbers.has(selected)?'叙事锚点':'当前静帧'}</p>
          <div aria-label="切换有图镜头">
            <button type="button" disabled={index===0} onClick={()=>setSelected(availableShots[index-1])}>上一帧</button>
            <button type="button" disabled={index===availableShots.length-1} onClick={()=>setSelected(availableShots[index+1])}>下一帧</button>
          </div>
        </header>
        <div className={selectedFrames.length===2?'dust-pair':'dust-current-frame'}>{selectedFrames.map(figure=><DustFigure key={figure.path} figure={figure}/>)}</div>
      </div>
    </div>
    <div className="dust-anchor-heading"><h3>八个叙事锚点</h3><p>确定角色、红车、空间和冷暖关系，再据此补齐其他镜头。</p></div>
    <ol className="dust-anchor-list">
      {anchors.map(shot=>{
        const figure=frames[shot]?.[0]
        if(!figure) return null
        return <li key={shot}><button type="button" aria-controls="dust-selected-shot" aria-pressed={selected===shot} onClick={()=>{
          setSelected(shot)
          jumpToStudySection('dust-selected-shot')
        }}>
          <img src={figurePreview(figure)} alt="" loading="lazy" decoding="async"/>
          <span className="dust-kicker">{formatShot(shot)}{shot===8?' · 双画面':''}</span><span>{figure.title}</span>
        </button></li>
      })}
    </ol>
  </>
}

function Comparison({revision}:{revision:Revision}) {
  const [split,setSplit]=useState(50)
  const open=useCasePictures()
  if(revision.layout==='pair') return <div className="dust-pair dust-revision-pair">
    <DustFigure figure={revision.before}/><DustFigure figure={revision.current}/>
  </div>

  return <div className="dust-comparison">
    <div className="dust-split">
      <img src={figurePreview(revision.current)} alt={revision.current.alt} loading="lazy" decoding="async"/>
      <img src={figurePreview(revision.before)} alt={revision.before.alt} loading="lazy" decoding="async" style={{clipPath:`inset(0 ${100-split}% 0 0)`}}/>
      <span className="dust-split-needle" style={{left:`${split}%`}} aria-hidden="true"><span>↔</span></span>
      <span className="dust-split-labels" aria-hidden="true"><span>修改前</span><span>当前静帧</span></span>
      <input type="range" min="0" max="100" value={split} onChange={event=>setSplit(Number(event.target.value))} aria-label={`镜头 ${revision.shot} · 比较修改前与当前静帧`} aria-valuetext={`修改前占 ${split}%`}/>
    </div>
    <div className="dust-split-actions">
      <button type="button" onClick={()=>open(revision.before)}>放大修改前 <Icon name="plus" size={14}/></button>
      <button type="button" onClick={()=>open(revision.current)}>放大当前静帧 <Icon name="plus" size={14}/></button>
    </div>
    {revision.evidence && <p className="dust-comparison-note">{revision.evidence}</p>}
  </div>
}

function Decisions({items}:{items:readonly (readonly [string,string])[]}) {
  return <dl className="dust-decisions">{items.map(([term,copy])=><div key={term}><dt>{term}</dt><dd>{copy}</dd></div>)}</dl>
}

export function DustlingTownStory({project}:{project:Project}) {
  return <CasePictures dialogClassName="dust-image-dialog">
    <article className="dust-case" aria-label="浮尘小镇案例正文">
      <header className="dust-hero" id="dustling-intro" tabIndex={-1}>
        <div className="dust-hero-title">
          <p className="dust-kicker">原创动画 IP · AIGC 视觉开发</p>
          <h1>{project.title}<small>Dustling Town</small></h1>
          <p className="dust-film-title">黎明前的玩具车</p>
        </div>
        <DustFigure figure={harbor} hero/>
        <div className="dust-hero-copy">
          <p className="dust-lead">黎明的大清扫逼近，一位尘灵想把红色玩具车送回已经长大的主人身边。</p>
          <p className="dust-byline"><strong>胡伦</strong><span>原创概念、角色与场景设计、分镜规划、审片与定向修订</span></p>
          <a className="dust-text-link" href="#dustling-workflow" onClick={event=>{event.preventDefault();jumpToStudySection('dustling-workflow')}}>查看 AI 工作流 <Icon name="diagonal" size={15}/></a>
        </div>
      </header>
      <dl className="dust-facts">
        <div><dt>已建立视觉设定</dt><dd><strong>{characters.length}</strong> 位角色 · <strong>{worlds.length}</strong> 个场景</dd><dd>世界规则、设定表与场景母图</dd></div>
        <div><dt>已制作静帧</dt><dd><strong>{availableShots.length}</strong> 个镜号</dd><dd>{frameTotal} 张静帧 · 覆盖 {anchors.length} 个叙事锚点</dd></div>
        <div><dt>短片规划</dt><dd><strong>{shotNumbers.length}</strong> 镜 · 约 3 分 30 秒</dd><dd>无对白 · 动态短片未完成</dd></div>
      </dl>
      <ChapterNav/>
      <div className="dust-body">
        <Chapter id="dustling-origin" label="Story Concept" title="被放下的东西，还能去哪里？">
          <div className="dust-origin">
            <div className="dust-prose">
              <p>一截铅笔、一枚纽扣、一辆玩具车。在人类看不见的缝隙里，遗落物、尘埃和情感残响孕育出约 1–3 毫米高的尘灵。它们修补旧东西，也保存那些正在褪色的记忆。</p>
              <p>黎明的大清扫将至，洛鲁鲁想把红车送回长大的主人身边。白风逼近时，他必须在让主人想起这辆车和救下同伴之间作出选择。</p>
              <blockquote>被放下，不等于被否定。</blockquote>
            </div>
            <DustFigure figure={openingScale}/>
          </div>
        </Chapter>
        <Chapter id="dustling-characters" label="Character Design" title="用旧物写出角色" lead="三位尘灵各自携带能说明身份的旧物。剪影、持物和动作同时确定，才能在不同镜头里保持辨识度。">
          {characters.map(character=><section className="dust-character" key={character.english}>
            <div className="dust-character-copy">
              <h3>{character.name} <small>{character.english}</small></h3>
              <p className="dust-character-function">{character.function}</p>
              <dl><div><dt>轮廓与表演</dt><dd>{character.design}</dd></div><div><dt>道具与生成约束</dt><dd>{character.rule}</dd></div></dl>
            </div>
            <DustFigure figure={character.sheet}/>
            <DustFigure figure={character.detail} detail/>
          </section>)}
        </Chapter>
        <Chapter id="dustling-world" label="Worldbuilding" title="从床缝走进另一个尺度" lead="人类只以手、背影或局部动作出现。家具边缘、纸屑和纤维建立空间尺度，少量暖光引导视线。">
          <div className="dust-worlds">
            <div className="dust-world-feature">
              <DustFigure figure={worlds[0]}/>
              <div className="dust-world-scale"><p className="dust-kicker">尘灵设定</p><strong>1–3 <small>毫米</small></strong><p>同一根纤维，在人类房间里几乎看不见，到了尘灵视角便是树林。记忆画以尘灵能拿在手里的尺寸出现。</p></div>
            </div>
            <div className="dust-pair dust-world-pair">{worlds.slice(1,3).map(world=><DustFigure figure={world} key={world.title}/>)}</div>
            <div className="dust-world-close">
              <p>洛鲁鲁身边，玩具车大得像一座建筑。对他的世界来说，人类的清扫会变成卷走纤维与旧物的「白风」。</p>
              <DustFigure figure={worlds[3]}/>
            </div>
          </div>
        </Chapter>
        <Chapter id="dustling-board" label="Storyboard" title="用动作和光线讲无对白故事" lead="这辆车在床底是真实的庞然大物，在记忆森林里是一张可以捧在手里的画。索引按镜号排列，逐镜时长尚未确定。">
          <Storyboard/>
        </Chapter>
        <Chapter id="dustling-workflow" label="AI Workflow" title="从确定规则到逐镜复验" lead="我先把故事任务与视觉标准定下来，再用 AI 探索画面。每次修订由人工定位偏差、写清约束，并复验修订静帧。">
          <div className="dust-production">
            {production.map(group=><section className="dust-process-group" key={group.title} aria-label={group.title}>
              <h3>{group.title}</h3>
              <ol start={group.start}>{group.steps.map(([title,copy,owner],index)=>
                <li key={title}>
                  <span className="dust-step-number" aria-hidden="true">{formatShot(group.start+index)}</span>
                  <h4>{title}</h4><p>{copy}</p><span className={owner.startsWith('AI')?'dust-owner dust-owner--ai':'dust-owner'}>{owner}</span>
                </li>
              )}</ol>
            </section>)}
          </div>
          <div className="dust-review-gates">
            <h3>我用三个问题审查静帧</h3>
            <dl>{reviewGates.map(([title,copy])=><div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
          </div>
          <div className="dust-prompt">
            <h3>提示词的七个控制维度</h3>
            <p>以镜头 09 为例，按创作稿记载的约束整理任务。历史提示词原文待补。</p>
            <dl>{promptDimensions.map(([term,meaning,example])=><div key={term}><dt>{term}</dt><dd>{meaning}</dd><dd>{example}</dd></div>)}</dl>
            <a className="dust-text-link" href="#dustling-revision-09" onClick={event=>{event.preventDefault();jumpToStudySection('dustling-revision-09')}}>查看镜头 09 的修订 <Icon name="diagonal" size={15}/></a>
          </div>
        </Chapter>
        <Chapter id="dustling-revisions" label="Iteration" title="生成偏差怎样被定位与修正" lead="按问题、原因、约束、策略和结果记录修订。图注交代每组证据能核对什么，以及还有哪些验证待完成。">
          {revisions.map(revision=><section className={`dust-revision dust-revision--${revision.layout}`} id={`dustling-revision-${formatShot(revision.shot)}`} tabIndex={-1} key={revision.shot} aria-label={`镜头 ${formatShot(revision.shot)} 修订`}>
            <header><p className="dust-kicker">镜头 {formatShot(revision.shot)}</p><h3>{revision.title}</h3></header>
            <div className="dust-revision-content">
              <Comparison revision={revision}/>
              <Decisions items={revision.decisions}/>
            </div>
            {revision.shot===24 && <div className="dust-car-reference">
              <h4>跨镜头核对 · 15 与 24 的红车</h4>
              <div className="dust-pair">{carReference.map(figure=><DustFigure figure={figure} key={figure.path}/>)}</div>
            </div>}
            <p className="dust-evidence-note"><strong>一致性复验</strong> {revision.check}</p>
          </section>)}
          {ruleChecks.map(rule=><section className="dust-revision dust-rule-check" key={rule.title}>
            <header><p className="dust-kicker">{rule.status}</p><h3>{rule.title}</h3></header>
            <div className="dust-revision-content">
              <div className={rule.figures.length>1?'dust-pair':undefined}>
                {rule.figures.map(figure=><DustFigure key={figure.path} figure={figure}/>)}
              </div>
              <Decisions items={rule.decisions}/>
            </div>
          </section>)}
        </Chapter>
        <Chapter id="dustling-reflection" label="Contribution" title="我负责把视觉选择变成可复用的规则">
          <div className="dust-reflection">
            <div><h3>胡伦 · 原创概念与视觉开发</h3><p>提出 IP 命题和受众方向，建立三位角色、四个场景及道具的规则。把故事拆成 28 镜、选定 8 个叙事锚点，再根据参考图和逐镜审片推进静帧修订。</p></div>
            <div><h3>下一步 · 动态分镜</h3><p>先补齐缺失镜位，再试拍人物动作、车体运动与白风的环境响应。动态节奏确认后再推进声音和剪辑。</p></div>
          </div>
          <div className="dust-ending">
            <Link className="dust-text-link" to="/work"><Icon name="back" size={16}/> 返回快速作品集</Link>
            <a className="dust-text-link" href="#dustling-intro" onClick={event=>{event.preventDefault();jumpToStudySection('dustling-intro')}}>回到首屏 ↑</a>
          </div>
        </Chapter>
      </div>
    </article>
  </CasePictures>
}
