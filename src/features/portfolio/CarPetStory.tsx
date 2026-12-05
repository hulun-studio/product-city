import { useRef, useState } from 'react'
import { Icon } from '../../components/Icons'
import { carpetAsset, carpetFigures, carpetMeasures, carpetOutline, carpetWorkflow, type CarpetFigure } from '../../content/carpet-case'
import './carpet-story.css'

export function CarPetStory() {
  const dialog=useRef<HTMLDialogElement>(null)
  const [activeFigure,setActiveFigure]=useState<CarpetFigure>(carpetFigures[0])
  const openFigure=(figure:CarpetFigure)=>{
    setActiveFigure(figure)
    dialog.current?.showModal()
  }

  return <div className="carpet-story">
    <section className="carpet-hero" aria-labelledby="carpet-title">
      <div className="carpet-hero-copy">
        <p className="carpet-kicker">AI 产品 <span/> 2026 竞赛交互原型</p>
        <h1 id="carpet-title">CarPet Agent<small>汽车全生命周期 AI 智能体</small></h1>
        <p>让年轻首购车主围绕同一辆车管理养护、出行与共同经历。车宠记住上一次发生了什么，在下一次用车时给出有出处的建议。</p>
        <a href="#evidence" className="carpet-evidence-link" onClick={jumpTo('evidence')}>查看原型实拍 <Icon name="diagonal" size={16}/></a>
      </div>
      <figure className="carpet-hero-visual">
        <div className="carpet-hero-shots">
          <img className="hero-judgment" src={carpetAsset('judgment')} width="716" height="748" alt={carpetFigures[0].alt} fetchPriority="high" />
          <img className="hero-evidence" src={carpetAsset('evidence')} width="716" height="616" alt={carpetFigures[1].alt} />
        </div>
        <figcaption><span>判断建议 · 依据面板</span><span>原始 Demo 实拍 · 模拟场景</span></figcaption>
      </figure>
    </section>
    <dl className="carpet-facts">
      <div><dt>个人角色</dt><dd>产品策划与 AI 能力设计</dd></div>
      <div><dt>项目时间与团队</dt><dd>2026.07–08 · 2 人</dd></div>
      <div><dt>项目状态</dt><dd>已完成可交互竞赛原型</dd></div>
      <div><dt>赛事记录</dt><dd>懂车帝赛道 40 强<small>据简历与参赛方案</small></dd></div>
    </dl>

    <div className="carpet-reading">
      <nav className="carpet-toc" aria-label="案例目录"><p>案例目录</p>{carpetOutline.map(({id,title})=><a key={id} href={`#${id}`} onClick={jumpTo(id)}>{title}</a>)}</nav>
      <article className="carpet-article" aria-label="CarPet Agent 案例正文">
        <section id="problem" tabIndex={-1}>
          <p className="carpet-kicker">01 · DISCOVERY</p><h2>第一次养车，怎么知道现在该做什么？</h2>
          <p>一位刚买车的用户准备周末出行。他需要结合最近保养、当前里程、车辆状态和行程来判断该做什么，但这些信息可能散落在车主 App、保养凭证、搜索结果和聊天记录里。对平台而言，选车之后的关系也缺少连续的服务入口。</p>
          <p>方案聚焦年轻首购车主，从低频但判断成本高的养护和出行问题切入。简历记录了车主访谈和竞品分析。首购车主是否愿意持续维护车辆档案，仍需在真实使用中验证。</p>
          <ul className="carpet-actors">
            <li><strong>车主</strong><span>把碎片记录转成下一步，遇到不确定的建议时能追溯依据。</span></li>
            <li><strong>平台</strong><span>通过购后服务延续关系，并探索内容、活动和服务的匹配。</span></li>
            <li><strong>服务商</strong><span>在用户授权且需求明确时获得更清楚的服务上下文。该环节属于后续假设。</span></li>
          </ul>
        </section>

        <section id="strategy" tabIndex={-1}>
          <p className="carpet-kicker">02 · PRODUCT CHOICES</p><h2>先证明车辆上下文能改善一次决策</h2>
          <div className="carpet-decisions">
            <div><h3>入口从通用问答接到车辆</h3><p>沿用方案中的平台助手入口，把明确的车辆身份和车主偏好接入车宠。这样一条养护建议可以复用车辆历史，而每次新对话只需要补问当前行程。</p></div>
            <div><h3>主动服务优先做必要事项</h3><p>用车辆建档、记忆、判断和行为回写跑通 MVP。提醒频率在领养时可选，游戏化反馈围绕真实用车事件设计。社区社交、实时车况、保险接入和二手交易放在后续验证。</p></div>
            <div><h3>分开存车况与共同经历</h3><p>保养、维修和里程按来源进入车辆档案。自驾经历与活动偏好进入车宠记忆。这样推荐能使用偏好，车况判断仍能追溯可核对的来源。</p></div>
          </div>
        </section>

        <section id="flow" tabIndex={-1}>
          <p className="carpet-kicker">03 · SERVICE LOGIC</p><h2>从车辆档案到养护任务</h2>
          <ol className="carpet-flow">{carpetWorkflow.map(({name,detail},i)=><li key={name}><span>0{i+1}</span><div><strong>{name}</strong><p>{detail}</p></div></li>)}</ol>
          <div className="carpet-callout"><strong>方案中的 Agent 链路</strong><p>多源感知 → 记忆检索 → 主动判断 → 工具调用 → 行为回写。依据入口展示本次引用了什么、来自何处，车主可据此核对或补充。</p></div>
          <p>仪表盘和保养凭证的图文读取属于规划。方案将数据来源分级，冲突时要求确认，事故或故障触发安全优先的紧急模式。原型用预设数据和情景呈现建议、解释和操作结果，真实模型推理、长期持久化和服务接口仍需验证。</p>
        </section>

        <section id="evidence" tabIndex={-1}>
          <p className="carpet-kicker">04 · PROTOTYPE EVIDENCE</p><h2>沿同一次周末出行看原型</h2>
          <p>以下截取自原始本地 Demo。里程、活动及记录为演示数据，画面展示的是参赛原型中的产品机制。点击截图可放大。</p>
          <div className="carpet-figures">{carpetFigures.map(figure=><figure key={figure.id}>
            <button type="button" onClick={()=>openFigure(figure)} aria-label={`放大${figure.title}`}><img src={carpetAsset(figure.id)} width="716" height={figure.height} alt={figure.alt} loading="lazy"/><span>放大 <Icon name="plus" size={14}/></span></button>
            <figcaption><strong>{figure.title}</strong><span>{figure.note}</span></figcaption>
          </figure>)}</div>
        </section>

        <section id="role" tabIndex={-1}>
          <p className="carpet-kicker">05 · CONTRIBUTION</p><h2>我负责产品策划与 AI 能力设计</h2>
          <div className="carpet-decisions">
            <div><h3>发现需求与确定范围</h3><p>结合车主访谈和竞品分析，拆解车主、平台与服务商诉求，选择年轻首购车主，明确车辆绑定、长期记忆和主动服务的 MVP 边界。</p></div>
            <div><h3>定义 Agent 的判断与可信机制</h3><p>主导长期 Memory 和 Agent 工作逻辑，设计记忆分层、数据来源标注、决策依据与高风险场景应对。</p></div>
            <div><h3>和队友推进原型交付</h3><p>完成核心用户路径与高保真原型，协作推进建档、任务推荐、保险及养护的工作流原型。现有 Demo 可核对的交付集中在领养、养护判断、依据、任务、活动回写和档案。</p></div>
          </div>
          <p>交付包括参赛方案与可交互 Demo。简历记录迭代围绕记忆、任务状态与可信验证展开。原型提供了从建议返回依据，再把下一步转成检查任务的可操作路径。</p>
        </section>

        <section id="validation" tabIndex={-1}>
          <p className="carpet-kicker">06 · VALIDATION</p><h2>先验证任务价值，再讨论留存</h2>
          <p>本地走查确认可领养、查看依据、生成任务和模拟回写。后续可邀请首购车主完成同一养护任务，观察是否理解建档价值、是否找到依据、何时忽略提醒。以下为试点拟观测指标。</p>
          <dl className="carpet-metrics">{carpetMeasures.map(({metric,definition,decision})=><div key={metric}><dt>{metric}</dt><dd><strong>{definition}</strong><span>{decision}</span></dd></div>)}</dl>
          <p className="carpet-source-note">资料依据为新版产品岗位简历、CarPet 参赛方案和本地交互 Demo。原型走查与赛事记录用于说明交付，留存和转化为后续验证指标。</p>
        </section>
      </article>
    </div>

    <dialog className="case-image-dialog" ref={dialog} aria-labelledby="carpet-image-title" onClick={event=>{if(event.target===event.currentTarget) dialog.current?.close()}}>
      <div><h2 id="carpet-image-title">{activeFigure.title}</h2><button type="button" aria-label="关闭放大图" onClick={()=>dialog.current?.close()} autoFocus><Icon name="close"/></button></div>
      <img src={carpetAsset(activeFigure.id)} width="716" height={activeFigure.height} alt={activeFigure.alt} loading="lazy"/>
      <p>{activeFigure.note} <a href={carpetAsset(activeFigure.id)} target="_blank" rel="noreferrer">打开原尺寸</a></p>
    </dialog>
  </div>
}

function jumpTo(id:string) {
  return (event:React.MouseEvent<HTMLAnchorElement>)=>{
    event.preventDefault()
    const section=document.getElementById(id)
    section?.scrollIntoView({block:'start'})
    section?.focus({preventScroll:true})
  }
}
