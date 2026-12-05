export const carpetOutline = [
  { id: 'problem', title: '需求与机会' },
  { id: 'strategy', title: '产品策略' },
  { id: 'flow', title: '核心流程与 AI' },
  { id: 'evidence', title: '原型证据' },
  { id: 'role', title: '个人贡献' },
  { id: 'validation', title: '验证计划' },
] as const

export const carpetFigures = [
  { id: 'judgment', title: '01 养护判断与检查任务', alt: '原型显示养护判断、出发前检查清单以及查看依据和生成任务按钮', height: 748, note: '预设周末出行场景。页面用一条建议承接三个检查项，并提供查看依据和生成任务的入口。' },
  { id: 'evidence', title: '02 本次判断的依据', alt: '原型以不同来源标签列出里程、最近保养、车辆记录、用车方式和当次计划', height: 616, note: '模拟数据按车辆记录、凭证验证、学习偏好和当次对话展示出处。' },
  { id: 'memory', title: '03 活动完成后的记忆', alt: '模拟活动完成后出现新增探索记忆和纪念章', height: 490, note: '在原型中点击「模拟活动完成」后，新增活动记忆随本次会话状态写入。' },
  { id: 'record', title: '04 车辆档案的来源分级', alt: '车辆档案时间线展示保养与检查记录，并区分平台验证、凭证验证和用户记录', height: 466, note: '车辆时间线展示客观事件与来源。原型另设「一起经历」页签，呈现车主与车的共同经历。' },
] as const

export type CarpetFigure = typeof carpetFigures[number]
export const carpetAsset = (id: CarpetFigure['id']) => `${import.meta.env.BASE_URL}images/carpet/${id}.webp`

export const carpetWorkflow = [
  { name: '领养并建档', detail: '选择演示车辆，设置名称与提醒频率。车辆提供长期服务所需的身份锚点。' },
  { name: '发起或感知需求', detail: '原型跳转到成长后的车宠首页。用户提出周末出行问题，也能看到 Life Pulse 的主动提示。' },
  { name: '判断并给出任务', detail: '驾驶舱呈现养护建议、检查项、信息来源和任务入口。' },
  { name: '活动结束后回写', detail: '模拟完成活动后写入探索记忆和偏好状态。车辆档案和共同经历可以分开查看。' },
] as const

export const carpetMeasures = [
  { metric: '绑定完成率', definition: '完成车辆绑定的人数 ÷ 进入绑定流程人数', decision: '检查填写成本和授权掉点，比较先看价值与先走完整绑定的差异。' },
  { metric: '任务完成率', definition: '确认完成的有效任务 ÷ 用户已领取的任务', decision: '区分真实完成、主动取消和提醒忽略，判断任务是否足够具体。' },
  { metric: '第 30 / 90 日留存', definition: '首次绑定队列中在第 30 / 90 日发生有效行为的用户比例', decision: '按首购队列与行为口径统一观察，判断价值是否延续到低频养护周期。' },
  { metric: '服务转化', definition: '完成目标服务的人数 ÷ 获得相应建议的合格曝光人数', decision: '与自然入口对照，同时观察通知关闭、来源纠错和高风险误触发。' },
] as const
