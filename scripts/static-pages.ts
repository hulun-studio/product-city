import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Plugin, ResolvedConfig } from 'vite'
import { caseUrl, projects } from '../src/content/projects.ts'
import { pageDirectory, pageInfo, pagePaths, siteName } from '../src/content/site.ts'

const escapeHtml = (value:string) => value.replace(/[&<>"']/g, char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]!))

export function staticPages():Plugin {
  let config:ResolvedConfig
  return {
    name:'product-city-static-pages',
    apply:'build',
    configResolved(resolved) { config=resolved },
    async closeBundle() {
      const output=resolve(config.root,config.build.outDir)
      const base=config.base
      const site=process.env.PRODUCT_CITY_SITE_URL?.trim()
      const publicUrl=site?new URL(`${site.replace(/\/$/,'')}/`):null
      if(publicUrl && (publicUrl.protocol!=='https:' || publicUrl.pathname!==base || publicUrl.username || publicUrl.password || publicUrl.search || publicUrl.hash)) {
        throw new Error('PRODUCT_CITY_SITE_URL must be an HTTPS site URL whose path matches the Vite base.')
      }
      const template=await readFile(resolve(output,'index.html'),'utf8')
      const pageLink=(path:string)=>`${base}${pageDirectory(path)}`
      const links=[['快速作品集','/work'],...projects.map(project=>[project.title,caseUrl(project.id)])].map(([label,path])=>`<li><a href="${escapeHtml(pageLink(path))}">${escapeHtml(label)}</a></li>`).join('')
      for(const path of [...pagePaths,'/404']) {
        const info=pageInfo(path)
        const canonical=publicUrl?new URL(pageDirectory(path),publicUrl).href:''
        const image=publicUrl?new URL('images/share.jpg',publicUrl).href:`${base}images/share.jpg`
        const social=[['og:title',info.title],['og:description',info.description],['og:type',path.startsWith('/work/')?'article':'website'],['og:site_name',siteName],['og:locale','zh_CN'],['og:image',image],['og:image:width','1200'],['og:image:height','630'],['og:image:alt','PRODUCT CITY 产品浮岛全景'],...(canonical?[['og:url',canonical]]:[])].map(([key,value])=>`<meta property="${key}" content="${escapeHtml(value)}" />`).join('\n    ')
        const robots=publicUrl&&info.indexable?'index,follow':'noindex,follow'
        const head=`<title>${escapeHtml(info.title)}</title>\n    <meta name="description" content="${escapeHtml(info.description)}" />\n    <meta name="robots" content="${robots}" />\n    ${canonical&&info.indexable?`<link rel="canonical" href="${escapeHtml(canonical)}" />\n    `:''}${social}\n    <meta name="twitter:card" content="summary_large_image" />`
        const html=template.replace(/<title>.*?<\/title>/,()=>head).replace(/<div id="root"><\/div>/,()=>`<div id="root" data-entry="${escapeHtml(path)}"><main class="editorial static-intro"><h1>${escapeHtml(info.heading)}</h1><p>${escapeHtml(info.description)}</p><nav aria-label="作品集目录"><ul>${links}</ul></nav></main></div>`)
        const target=path==='/404'?output:resolve(output,pageDirectory(path))
        await mkdir(target,{recursive:true})
        await writeFile(resolve(target,path==='/404'?'404.html':'index.html'),html)
      }
      const urls=publicUrl?pagePaths.filter(path=>pageInfo(path).indexable).map(path=>`<url><loc>${escapeHtml(new URL(pageDirectory(path),publicUrl).href)}</loc></url>`):[]
      await writeFile(resolve(output,'robots.txt'),publicUrl?`User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml',publicUrl).href}\n`:'User-agent: *\nDisallow: /\n')
      await writeFile(resolve(output,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>\n`)
      await writeFile(resolve(output,'.nojekyll'),'')
    },
  }
}
