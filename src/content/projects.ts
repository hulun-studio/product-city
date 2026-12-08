export interface Project {
  id: string
  title: string
  building: string
  english: string
  category: string
  status: string
  role: string
  summary: string
  evidence: string
  color: string
  tags?: readonly string[]
}

export const projects: Project[] = [
  { id: 'carpet', title: 'CarPet Agent', building: '智能出行中心', english: 'Mobility Hub', category: 'AI 产品', status: '参赛交互原型', role: '产品策划与 AI 能力设计', summary: '面向年轻首购车主的汽车全生命周期 AI 智能体，从一次养护判断连接车辆档案、建议依据和出行任务。', evidence: '本地原型可走查领养、养护判断与依据、任务、模拟活动回写和车辆档案。', color: '#a85540' },
  { id: 'renderpilot', title: 'RenderPilot', building: 'AI 创意工作室', english: 'AI Studio', category: 'AI 工作流', status: 'Web 工具原型', role: '梳理建筑渲染工作流、搭建工具原型', summary: '把建筑渲染需求、提示词、图像版本和评审意见放入同一工作流。', evidence: '本地 Web Demo 包含 Brief、提示词模板、图片版本与评价。', color: '#536f68' },
  { id: 'after-gallery', title: 'After Gallery', building: '数字艺术展馆', english: 'Digital Gallery', category: '产品原型', status: 'Web 交互原型', role: '归档结构、角色流程与产品原型', summary: '为高校毕业展建立可持续浏览的展后档案，串起展览、展区、作品与创作者。', evidence: '本地原型演示浏览、模拟 AI 解读、投稿与审核。', color: '#8a7967' },
  { id: 'fabrication-lab', title: '智能建造实验室', building: '数字制造工坊', english: 'Fabrication Lab', category: '技术实践', status: '实验室实践', role: '参数化建模与机器人打印实验参与', summary: '从数字模型和打印路径出发，观察机械臂执行与实体成型之间的关系。', evidence: '原始照片记录了设备、打印过程和实体样件。', color: '#6e777d' },
  { id: 'architecture', title: 'ULL', building: '城市设计街区', english: 'Urban Design District', category: '社区服务规划', status: '建筑毕业设计', role: '独立完成调研、功能规划与方案设计', summary: '以社区菜市场为入口，将多角色需求、全天消费场景与社区公共服务组织到同一个复合空间。', evidence: '9 个商圈对标、三个时段推演、建筑图纸与效果图。', color: '#87765c' },
  { id: 'media', title: '小红书 AI 建筑教学', building: '内容创作中心', english: 'Media Center', category: '内容运营', status: '实际账号运营', role: '选题与内容制作', summary: '面向建筑学习与设计人群分享 AI 辅助建筑表现的流程与案例。', evidence: '账号主页快照、三篇代表性笔记与读者反馈。', color: '#6d7773' },
  { id: 'about', title: '关于胡伦', building: '个人信息广场', english: 'Arrival Plaza', category: '个人介绍', status: '2028 届', role: '重庆大学建筑学硕士研究生', summary: '从设计空间，到设计产品。关注 AI 产品、复杂需求与跨学科实践。', evidence: '教育背景和项目经历见个人介绍。', color: '#61735d' },
  { id: 'dustling-town', title: '浮尘小镇', building: '记忆造物工坊', english: 'Memory Atelier', category: '原创 IP', status: '短片前期视觉开发', role: '原创概念、角色与场景设计、分镜规划及定向修订', summary: '一辆被遗忘的红色玩具车，串起尘灵的微观世界。用角色标准、分镜锚点和定向修订控制 AI 生成的一致性。', evidence: '三位角色设定、四个核心场景、16 个镜号的静帧及修订对照。', color: '#a56b32', tags: ['原创 IP', 'AIGC 视觉开发', 'AI 工作流'] },
]

export const projectById = Object.fromEntries(projects.map(project => [project.id, project])) as Record<string, Project | undefined>
export const caseUrl = (id: string) => id === 'about' ? '/about' : `/work/${id}`
