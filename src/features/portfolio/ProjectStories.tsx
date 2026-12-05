import { figures as f, mediaMetrics } from '../../content/case-materials'
import type { Project } from '../../content/projects'
import { CaseFigure, CaseStudy, StageList, StudySection } from './CaseDesign'

export function UllStory({project}:{project:Project}) {
  return <CaseStudy project={project} theme="ull" subtitle="社区生活服务场景规划与体验设计" cover={f.ull} meta="2024.04 · 本科个人毕业设计" outline={[
    ['market','商圈与需求'],['daily','分时策略'],['space','方案与推演'],['limits','成果与验证边界'],
  ]}>
    <StudySection id="market" title="先读懂商圈，再决定这里服务谁" label="场地与需求">
      <p>南坪的机会在于把社区居民反复发生的生鲜采购，与传统商圈希望延续的生活性结合起来。原始方案对标重庆 9 个传统和新兴商圈，从消费特色、客流停留及业态定位读出不同场所的使用方式，再回到南坪场地判断适合保留和补充的功能。</p>
      <div className="study-split"><CaseFigure figure={f.benchmark}/><dl className="study-rows">
        <div><dt>居民</dt><dd>近距离买菜、停留交流，同时有日常休憩和社区活动需求。</dd></div><div><dt>商贩</dt><dd>经营需要稳定摊位、可达性和持续客流。</dd></div><div><dt>游客</dt><dd>通过餐饮、展览和市场活动体验地方生活。</dd></div><div><dt>运营方</dt><dd>协调经营与公共活动，并组织不同时段的使用与交接。</dd></div>
      </dl></div>
      <p className="study-takeaway">方案把高频生鲜作为稳定入口。公共服务和体验业态承担停留价值，分别配置到适合的楼层和时段。</p>
    </StudySection>
    <StudySection id="daily" title="安排一天的生活路径" label="分时运营设想">
      <ol className="ull-day">
        <li><time>06:00–12:00</time><strong>早市与邻里交流</strong><p>活动集中在下层，围绕买卖、挑选和休闲交流。</p></li>
        <li><time>12:00–19:00</time><strong>服务向上延伸</strong><p>下层继续经营。上部公共活动引入美食、展览、社区花园及休闲。</p></li>
        <li><time>19:00–24:00</time><strong>把空出的界面交给社区</strong><p>设计设想将下层部分市场界面转为公共活动场所，承接广场舞和故事会等活动。</p></li>
      </ol>
      <CaseFigure figure={f.operations}/>
    </StudySection>
    <StudySection id="space" title="用功能和动线处理需求冲突" label="方案决策">
      <StageList items={[
        ['快速采购与长时间停留','把必达、周转快的市场布置在下部，用上层社区功能承接休憩和社交。'],
        ['本地日常与商圈体验','把居民使用频率高的业态作为基础，以地方餐饮、展览和开放活动增加游客停留理由。'],
        ['固定经营与分时复用','在设计中预留可转换空间。摊位退场、清洁与开放交接是实际运营前要验证的条件。'],
      ]}/>
      <div className="study-gallery"><CaseFigure figure={f.program}/><CaseFigure figure={f.circulation}/><CaseFigure figure={f.plan}/><CaseFigure figure={f.interior}/></div>
    </StudySection>
    <StudySection id="limits" title="方案输出了什么，运营还要验证什么" label="设计交付">
      <p>我独立完成市场分析、角色需求拆解、功能规划、三维模型和完整设计方案。原始图版记录了从商圈与场地分析、业态关系到分时路径、平面和空间表达的推演。</p>
      <p>提升停留时长和空间利用率属于设计目标。若进入试运营，可按时段记录采购路径、市场到社区楼层的实际到达、场地转换成本及居民活动冲突。现有成果为本科建筑设计。</p>
    </StudySection>
  </CaseStudy>
}

export function RenderPilotStory({project}:{project:Project}) {
  return <CaseStudy project={project} theme="renderpilot" subtitle="建筑 AI 渲染工作流工具" cover={f.renderpilot} meta="事务所实践衍生 · V1 浏览器端原型" outline={[
    ['practice','工作现场'],['workflow','标准化流程'],['variables','Prompt 变量'],['verification','原型及验证'],
  ]}>
    <StudySection id="practice" title="图能生成，团队还需要把结果交付出去" label="真实业务背景">
      <p>在元象建筑事务所任助理建筑师期间，我参与建筑方案可视化，按体量、材质、光影和风格拆解设计需求，并用外部 AIGC 工具辅助方案比选和客户汇报。随着项目和图片版本增多，口头需求、提示词和评审意见难以重新对齐。</p>
      <div className="study-statband"><div><strong>500–600</strong><span>实习期间制作的 AI 辅助设计图像</span></div><div><strong>约 1 小时</strong><span>个人实践常规初稿耗时，原简历记为此前数小时</span></div></div>
      <p className="study-caption">以上数据来自简历记录的实习实践。RenderPilot V1 已在本地验证样例流程，工具提效仍需在团队使用中测量。</p>
    </StudySection>
    <StudySection id="workflow" title="用一个任务串起输入、版本和评审" label="主流程与优先级">
      <ol className="study-pipeline" aria-label="RenderPilot 主工作流"><li>结构化 Brief</li><li>生成 Prompt</li><li>外部出图</li><li>回传版本</li><li>评价和修订</li></ol>
      <dl className="study-rows"><div><dt>先做需求与版本</dt><dd>项目下建立任务，记录用途、阶段、约束与版本。这样要求可以复用，出图返回后也有上下文。</dd></div><div><dt>再做评审与模板</dt><dd>将形体、比例、材质、光影等评价和问题标签沉淀为修订提示。验证复用价值后再考虑更重的自动化。</dd></div><div><dt>延后团队化能力</dt><dd>原型以浏览器本地保存和导入导出交付。团队权限、批量执行和直接调用模型 API 属于后续范围。</dd></div></dl>
      <CaseFigure figure={f.dashboard}/>
    </StudySection>
    <StudySection id="variables" title="把设计判断翻译为可控的 Prompt" label="变量体系">
      <div className="study-split"><dl className="study-rows"><div><dt>任务基线</dt><dd>项目类型、设计阶段、图像类型和原始需求确定用途。</dd></div><div><dt>空间与表达</dt><dd>体量、材料、氛围、光照、人群尺度、构图及参考风格控制画面。</dd></div><div><dt>限制与输出</dt><dd>保留约束，将限制映射到负向表达，再按照目标工具、语言和长短格式生成。</dd></div></dl><CaseFigure figure={f.renderpilot}/></div>
      <p className="study-takeaway">例如，「沿街商业入口需要更开放」拆成退台灰空间、适量人物、黄昏暖光和较克制的材料表达，再约束夸张曲面和过度赛博风。</p>
    </StudySection>
    <StudySection id="verification" title="原型验证到编辑与评审链路" label="交付与下一步">
      <p>我梳理结构化模板和任务流程，搭建浏览器原型。样例项目可查看生成的提示词、原有图片版本和评价入口。评价页用维度打分和问题标签组织修订提示词。外部工具负责出图，示例版本分数是样例数据。</p>
      <CaseFigure figure={f.scoring}/>
      <p>下一轮可让建筑师按同一份 Brief 分别完成手动与工具流程，比较任务记录耗时、Prompt 复用、交接遗漏和评审返工，判断团队是否值得改变现有流程。</p>
    </StudySection>
  </CaseStudy>
}

export function GalleryStory({project}:{project:Project}) {
  return <CaseStudy project={project} theme="gallery" subtitle="数字展览归档平台" cover={f.gallery} meta="Next.js 本地 Web Demo · 模拟数据与 AI" outline={[
    ['roles','角色与需求'],['archive','归档结构'],['demo','Web Demo 与边界'],
  ]}>
    <StudySection id="roles" title="让展览结束之后仍可被理解" label="产品定位">
      <p>毕业展撤展后，作品往往散落在推文、网盘和个人作品集中。产品同时面对三类需求，观众要补看和回溯，创作者要维护作品及说明，管理方要处理归档与版权审核。</p>
      <div className="study-triptych"><div><h3>观众</h3><p>查找展览、从展区了解作品，再收藏或提交联系意向。</p></div><div><h3>创作者</h3><p>提交作品和材料，编辑说明，确认版权并查看审核状态。</p></div><div><h3>管理员</h3><p>审核、驳回或下架作品，并处理询价和版权反馈。</p></div></div>
    </StudySection>
    <StudySection id="archive" title="从策展语境进入作品，而后回到作者" label="信息架构">
      <ol className="study-pipeline" aria-label="展览归档信息架构"><li>展览</li><li>展区</li><li>作品档案</li><li>艺术家主页</li></ol>
      <p>以展览保留策展语、展期和参展关系，再按展区组织观看。作者主页聚合作品和参与过的展览。首版用 CSS 模拟展墙，交互重点放在发现展览、区分原始创作说明与辅助解读、以及跨页收藏。</p>
      <CaseFigure figure={f.galleryFilters}/>
    </StudySection>
    <StudySection id="demo" title="先跑通观展、投稿和审核三条路径" label="从 0 到 1 的原型">
      <CaseFigure figure={f.admin}/>
      <p>我参与梳理展览归档、角色路径、信息架构和原型设计，并以 Web Demo 表达主要流程。作品 AI 解读与说明生成采用 Mock AI，创作者可编辑文本。收藏、投稿、询价和审核通过本地状态联动，身份切换是模拟入口。</p>
      <p>开发 Brief 与产品说明记录了取舍，本地原型已走查检索、清除筛选和管理审核入口。下一步用有授权的真实展览资料测量录入成本、归档完整度和观众检索效率。</p>
    </StudySection>
  </CaseStudy>
}

export function LabStory({project}:{project:Project}) {
  return <CaseStudy project={project} theme="lab" subtitle="数字建造与 3D 打印实践" cover={f.equipment} meta="2025.09–2026.11 · 重庆大学智能建造实验室" outline={[
    ['chain','数字到实体'],['field','样件观察'],['checks','排查与证据'],
  ]}>
    <StudySection id="chain" title="在模型、路径、机械臂和实体之间做校对" label="实际参与">
      <p>作为科研项目成员，简历记录我参与 30 余次机器人 3D 打印实验，使用 Rhino、Grasshopper 与 KUKA 机械臂开展参数化建模、打印路径和成型实验。</p>
      <StageList items={[
        ['Rhino 几何建模','理解目标构件的边界、曲面关系和接合位置。'],
        ['Grasshopper 参数与路径','参与从构件几何到打印路径的组织和检查，关注层间连续性及边界。'],
        ['KUKA 执行与成型','参与实验中的路径执行和现场成型观察，将可见实体与数字路径对齐。'],
        ['用样件返回数字端','把可见的层纹、边缘和构件组合当作下一轮对照位置。'],
      ]}/>
    </StudySection>
    <StudySection id="field" title="实体照片记录了曲面、层纹和组合关系" label="现场证据">
      <div className="study-gallery lab-photos"><CaseFigure figure={f.assembly}/><CaseFigure figure={f.layers}/></div>
    </StudySection>
    <StudySection id="checks" title="先定位偏差出现在哪一段" label="问题处理框架">
      <p>遇到实体和模型预期不一致，可以观察同一位置的几何、路径与成型，判断偏差可能出现在哪一段。照片清楚记录了曲面层纹与构件组合，可用于定位观察点。具体故障根因需要结合当次路径参数、设备记录和对照样件判断。</p>
    </StudySection>
  </CaseStudy>
}

export function MediaStory({project}:{project:Project}) {
  return <CaseStudy project={project} theme="media" subtitle="把 AI 出图变成可跟做的建筑教程" cover={f.noteThree} meta="小红书 · Spacit间造.AI · 实际内容运营" outline={[
    ['position','账号与选题'],['notes','笔记与数据'],['iteration','反馈与迭代'],
  ]}>
    <StudySection id="position" title="面向正在交图的建筑学生和设计师" label="账号定位">
      <p>内容从建筑设计的交付任务切入，覆盖 AI 出图、竞赛展板、图纸表达和分析图制作。选题按可复用的工作步骤组织，优先保留原始输入、示例结果及能帮助复现的提示词。</p>
      <ol className="study-pipeline" aria-label="笔记内容生产流程"><li>选择具体出图任务</li><li>整理参考与输入</li><li>试做并比较输出</li><li>用图文讲解并发布</li></ol>
    </StudySection>
    <StudySection id="notes" title="三篇教程各获得了哪些互动" label="运营证据">
      <div className="study-statband"><div><strong>738</strong><span>账号主页快照显示粉丝数</span></div><div><strong>8,564</strong><span>主页快照显示累计获赞与收藏</span></div></div>
      <p className="study-caption">数据为账号主页与三篇笔记截图当时的显示值。截图无明确统计日期。</p>
      <div className="media-samples">{mediaMetrics.map(({figure,likes,saves,comments})=><div key={figure.path}><CaseFigure figure={figure}/><dl><div><dt>点赞</dt><dd>{likes}</dd></div><div><dt>收藏</dt><dd>{saves}</dd></div><div><dt>评论</dt><dd>{comments}</dd></div></dl></div>)}</div>
    </StudySection>
    <StudySection id="iteration" title="有人想拿到提示词，也有人已经在尝试复现" label="反馈与迭代">
      <p>截图中能看到读者索取提示词，也有人反馈选了 4K 后出图仍模糊。作者在置顶评论中引导读者进入交流群获取后续提示词。可见反馈指向两项需求，既要可复制的输入，也要知道如何判断结果能否交付。</p>
      <p>下一轮教程可补充输入样式、导出分辨率检查和失败对照，帮助读者判断结果能否用于交图。可按笔记比较曝光、收藏与复现反馈，再决定是否延续该选题。</p>
    </StudySection>
  </CaseStudy>
}

const stories:Record<string,((props:{project:Project})=>React.JSX.Element)|undefined>={
  architecture:UllStory,renderpilot:RenderPilotStory,'after-gallery':GalleryStory,'fabrication-lab':LabStory,media:MediaStory,
}

export function ProjectStory({project}:{project:Project}) {
  const Story=stories[project.id]
  return Story?<Story project={project}/>:null
}
