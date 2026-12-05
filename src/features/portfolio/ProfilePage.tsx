import { Link } from 'react-router'
import { Icon } from '../../components/Icons'
import { asset } from '../../content/case-materials'
import { contactEmail, resumeFilename, resumePath } from '../../content/contact'
import { caseUrl } from '../../content/projects'
import './case-design.css'

export function ProfilePage() {
  return <main id="content" className="editorial profile-page">
    <section className="profile-intro">
      <div>
        <p className="study-label">关于我 · ABOUT</p>
        <h1>胡伦 <span>HU LUN</span></h1>
        <p className="profile-lead">重庆大学建筑学硕士研究生 · 2028 届<br/>求职方向为 AI 产品经理及互联网产品岗位</p>
        <p>建筑设计训练我把人的需求、场地约束和运营条件放到一起做取舍。后来在事务所做 AI 辅助可视化，我开始把这些问题转成团队能复用的任务与流程。如今，我把同样的方法用在 Agent 设计、数字档案和其他产品原型里。</p>
        <div className="profile-actions"><a className="action-button" href={asset(resumePath)} download={resumeFilename}>下载产品岗位简历 <Icon name="diagonal" size={16}/></a><a className="text-action" href={`mailto:${contactEmail}`}>邮件联系 <Icon name="diagonal" size={16}/></a></div>
      </div>
      <figure><img src={asset('images/profile/portrait.webp')} alt="胡伦个人照片" width="540" height="720"/><figcaption>胡伦 · HU LUN</figcaption></figure>
    </section>
    <section className="profile-section"><div className="editorial-rule"><h2>教育与实践</h2><span>EDUCATION & EXPERIENCE</span></div>
      <dl className="profile-timeline">
        <div><dt>2025.09—2028.07</dt><dd><h3>重庆大学 · 建筑学硕士</h3><p>预计 2028 年毕业。</p></dd></div>
        <div><dt>2025.09—2026.11</dt><dd><h3>重庆大学智能建造实验室 · 科研项目成员</h3><p>参与参数化建模、路径组织、机器人打印与实体观察。</p><Link to={caseUrl('fabrication-lab')}>查看数字建造实践 <Icon name="diagonal" size={14}/></Link></dd></div>
        <div><dt>2025.05—2025.09</dt><dd><h3>元象建筑事务所 · 助理建筑师</h3><p>参与方案可视化和 AIGC 辅助图像交付，从提示词复用与评审协作问题出发搭建 RenderPilot 原型。</p><Link to={caseUrl('renderpilot')}>查看 RenderPilot <Icon name="diagonal" size={14}/></Link></dd></div>
        <div><dt>2019.09—2024.07</dt><dd><h3>重庆大学城市科技学院 · 建筑学本科</h3><p>个人毕业设计 ULL 以社区市场为核心，研究角色需求和分时服务。</p><Link to={caseUrl('architecture')}>查看 ULL <Icon name="diagonal" size={14}/></Link></dd></div>
      </dl>
    </section>
    <section className="profile-section"><div className="editorial-rule"><h2>产品实践</h2><span>PRODUCT WORK</span></div>
      <div className="profile-projects"><Link to={caseUrl('carpet')}><h3>CarPet Agent <Icon name="diagonal" size={16}/></h3><p>将车辆档案、长期记忆与主动服务组织进车主 Agent 的竞赛原型。</p></Link><Link to={caseUrl('after-gallery')}><h3>After Gallery <Icon name="diagonal" size={16}/></h3><p>从展后内容消散的问题出发，设计归档、观展和审核路径。</p></Link></div>
    </section>
    <section className="profile-section profile-two">
      <div><div className="editorial-rule"><h2>技能</h2></div><dl className="study-rows"><div><dt>产品</dt><dd>用户调研、需求分析、竞品分析、PRD、Figma。</dd></div><div><dt>AI</dt><dd>了解 Agent、Memory、RAG、Tool Calling 与多模态应用。使用 ChatGPT、Codex 与 Coze。</dd></div><div><dt>数据与表达</dt><dd>Excel、SQL、Power BI 基础。使用 Rhino、Grasshopper 和 Adobe 系列。</dd></div></dl></div>
      <div><div className="editorial-rule"><h2>获奖经历</h2></div><ul className="profile-awards"><li>重庆大学 2026 年学业一等奖学金</li><li>重庆大学 2025 年学业二等奖学金</li><li>钢结构创新竞赛一等奖</li><li>北新房屋杯二等奖</li><li>IAF 锋建筑节学生佳作</li></ul></div>
    </section>
    <footer className="editorial-footer"><span>PRODUCT CITY <i>·</i> 胡伦</span><Link to="/work">返回作品集 <Icon name="diagonal" size={14}/></Link></footer>
  </main>
}
