import { caseUrl, projectById, projects } from './projects.ts'

export const siteName = 'PRODUCT CITY · 胡伦'
export const siteDescription = '胡伦，重庆大学建筑学硕士研究生，2028 届。作品集收录 AI 产品、社区服务设计、工作流与跨学科实践。'

const staticRoutes = ['/', '/city', '/work', '/about', ...projects.filter(project=>project.id!=='about').map(project=>caseUrl(project.id))]
export const pagePaths = staticRoutes

export function pageInfo(path:string) {
  const project=path.startsWith('/work/')?projectById[path.slice(6)]:undefined
  if(project && project.id!=='about') return { heading:project.title, title:`${project.title} · ${siteName}`, description:project.summary, indexable:true }
  if(path==='/about') return { heading:'关于胡伦', title:`关于我 · ${siteName}`, description:siteDescription, indexable:true }
  if(path==='/city') return { heading:'产品浮岛', title:`产品浮岛 · ${siteName}`, description:siteDescription, indexable:false }
  if(path==='/work') return { heading:'快速作品集', title:`快速作品集 · ${siteName}`, description:siteDescription, indexable:true }
  if(path==='/') return { heading:'从设计空间，到设计产品', title:'PRODUCT CITY — 胡伦的产品之城', description:siteDescription, indexable:true }
  return { heading:'找不到这个页面', title:`找不到页面 · ${siteName}`, description:'打开快速作品集，浏览全部项目。', indexable:false }
}

export const pageDirectory = (path:string) => path==='/'?'':`${path.slice(1)}/`

export function shareUrl(path:string) {
  const base=new URL(import.meta.env.BASE_URL,window.location.origin)
  return new URL(import.meta.env.PROD?pageDirectory(path):`#${path}`,base).href
}
