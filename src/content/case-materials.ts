export type Figure = { path:string; preview?:string; title:string; alt:string; note:string }

export const asset = (path:string) => `${import.meta.env.BASE_URL}${path}`

const compactImages=new Set(['ull/exterior','ull/benchmark','ull/circulation','ull/decision-map','ull/interior','ull/operations','ull/plan','renderpilot/prompt'])
export function figurePreview(figure:Figure) {
  if(figure.preview) return asset(figure.preview)
  const name=figure.path.slice('images/'.length,-'.webp'.length)
  return asset(compactImages.has(name)?`images/${name}-preview.webp`:figure.path)
}

export const figures = {
  ull: {path:'images/ull/exterior.webp',title:'菜市场综合体效果图',alt:'开敞菜市场作为底层，连续阳台和外部楼梯连接上层社区空间',note:'ULL 原始作品集第 3 页节选，建筑方案效果图。'},
  benchmark: {path:'images/ull/benchmark.webp',title:'商圈与场地研究',alt:'重庆商圈样本、南坪场地现状与区位关系的比较分析',note:'原始 ULL 图版第 4 页。以消费特色、客流停留与定位归纳传统和新兴商圈的差异。'},
  program: {path:'images/ull/decision-map.webp',title:'角色、业态与功能关系',alt:'人群、使用需求、空间与分层功能的映射分析',note:'原始 ULL 图版第 5 页。记录从人群与场景导向功能的方案推演。'},
  operations: {path:'images/ull/operations.webp',title:'早、中、晚生活路径',alt:'三个轴测图标出不同时间段启用的市场、社区服务和公共活动空间',note:'原始 ULL 图版第 6 页。时间段属于设计的运营假设。'},
  circulation: {path:'images/ull/circulation.webp',title:'连接周边与内部慢行',alt:'场地、外部商业节点与综合体内部步行线路的分析图',note:'原始 ULL 图版第 7 页。'},
  plan: {path:'images/ull/plan.webp',title:'负一层与首层平面',alt:'两张建筑平面图展示市场摊位布置与出入口关系',note:'原始 ULL 图版第 9 页，点击查看大图。'},
  interior: {path:'images/ull/interior.webp',title:'高层平面与市场空间',alt:'四层平面与两张市场内部效果图',note:'原始 ULL 图版第 11 页，方案表达。'},
  renderpilot: {path:'images/renderpilot/prompt.webp',title:'Prompt 工作台',alt:'RenderPilot 原型将沿街商业入口任务的要求整理为可复制的提示词',note:'原始本地 Demo 截图，演示项目及变量均为样例。'},
  dashboard: {path:'images/renderpilot/dashboard.webp',title:'项目与任务总览',alt:'项目仪表盘显示项目和任务状态',note:'原始本地 Demo，统计栏为演示工作区状态。'},
  scoring: {path:'images/renderpilot/scoring.webp',title:'图像评价与修订入口',alt:'评价页面为建筑形体、比例、光影和表达设置打分项和问题标签',note:'原始本地 Demo。示例分数和评语属于预置样本。'},
  gallery: {path:'images/gallery/archive.webp',title:'毕业展档案入口',alt:'After Gallery 的毕业展档案页标题与归档说明',note:'原始本地 Web Demo，示例展览用于归档结构演示。'},
  galleryFilters: {path:'images/gallery/filters.webp',title:'展览检索与筛选',alt:'用名称或关键词检索毕业展，按城市、专业、年份和状态筛选',note:'原始本地 Web Demo，命中数来自模拟数据。'},
  admin: {path:'images/gallery/admin.webp',title:'展览归档与审核工作台',alt:'After Gallery 管理页的角色、审核或展览归档入口',note:'原始本地 Web Demo，管理身份和业务数据为模拟。'},
  equipment: {path:'images/lab/equipment.webp',title:'机械臂与成型样件',alt:'实验场地内的橙色 KUKA 机械臂与半透明曲面打印样件',note:'用户提供的实验现场照片。'},
  assembly: {path:'images/lab/assembly.webp',title:'构件实体组合',alt:'实验室地面上相邻摆放的波纹打印构件',note:'用户提供的实验实体照片。'},
  layers: {path:'images/lab/layers.webp',title:'曲面与层纹细节',alt:'半透明打印构件上连续可见的沉积层纹',note:'用户提供的实验近照。照片用于观察成型，不作为尺寸、强度或合格率检测。'},
  noteOne: {path:'images/media/note-1.webp',title:'建筑竞赛展板生成提示词',alt:'笔记首图展示建筑鸟瞰图、平面分析和竞赛图版布局',note:'代表性笔记 1 的主图节选。'},
  noteTwo: {path:'images/media/note-2.webp',title:'竞赛级建筑展板生成示例',alt:'笔记截图中的景观建筑图版和附属分析图',note:'代表性笔记 2 的主图节选。'},
  noteThree: {path:'images/media/note-3.webp',title:'建筑分析图快速出图教程',alt:'小红书教程笔记展示多种建筑分析图及版式',note:'代表性笔记 3 的主图节选。'},
} satisfies Record<string, Figure>

export const projectCovers:Record<string,Figure|undefined>={architecture:figures.ull,renderpilot:figures.renderpilot,'after-gallery':figures.gallery,'fabrication-lab':figures.equipment,media:figures.noteThree}

projectCovers['dustling-town'] = {
  path:'images/dustling-town/harbor-cover.webp', title:'灰烬港口 · 概念静帧',
  alt:'窗纱与月光之间，一艘微型帆船驶过纤维构成的灰烬港口。',
  note:'来自浮尘小镇的场景设定。',
}

export const mediaMetrics = [
  {figure:figures.noteOne, likes:554, saves:415, comments:121},
  {figure:figures.noteTwo, likes:260, saves:223, comments:46},
  {figure:figures.noteThree, likes:333, saves:313, comments:6},
] as const
