import { execFileSync } from 'node:child_process'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const args=process.argv.slice(2)
const root=args.find(argument=>!argument.startsWith('--'))??'dist'
const plannedRoot=new Set(['.gitignore','CHANGELOG.md','DEPLOYMENT.md','README.md','index.html','package.json','pnpm-lock.yaml','playwright.config.ts','tsconfig.json','vite.config.ts'])
const sourcePath=/^(?:(?:src|tests|scripts)\/[\w/-]+(?:\.[\w-]+)*\.(?:tsx?|mjs|css)|\.github\/workflows\/[\w-]+\.ya?ml)$/
const documentPath=/^(?:city\/|work\/|about\/)?index\.html$|^work\/[a-z-]+\/index\.html$|^404\.html$/
const mediaPath=/^(?:images\/[a-z0-9/-]+\.(?:webp|jpg)|models\/[a-z0-9/_.-]+\.(?:glb|gltf|bin|webp|wasm|js)|files\/hu-lun-resume\.pdf|favicon\.svg)$/i
const generatedPath=/^assets\/[\w.-]+\.(?:js|css|woff2)$|^(?:sitemap\.xml|robots\.txt|\.nojekyll)$/
const credentialPatterns=[/-----BEGIN [\w ]*PRIVATE KEY-----/,/\b(?:gh[pousr]_[a-zA-Z0-9]{24,}|github_pat_[a-zA-Z0-9_]{30,}|sk-(?:proj-)?[a-zA-Z0-9_-]{24,}|AKIA[A-Z0-9]{16}|AIza[a-zA-Z0-9_-]{35})\b/]

function fail(message) { throw new Error(message) }

async function* files(path='') {
  for(const entry of await readdir(join(root,path),{withFileTypes:true})) {
    const name=path?`${path}/${entry.name}`:entry.name
    if(entry.isDirectory()) yield* files(name)
    else if(entry.isFile()) yield name
    else fail(`Unexpected non-file release entry: ${name}`)
  }
}

if(args.includes('--tracked')) {
  const tracked=execFileSync('git',['ls-files','--stage','-z'],{encoding:'utf8'}).split('\0').filter(Boolean)
  for(const entry of tracked) {
    const [index,path]=entry.split('\t',2)
    const [mode,object,stage]=index.split(' ')
    if((mode!=='100644'&&mode!=='100755') || stage!=='0') fail(`Unexpected index entry: ${path}`)
    if(!plannedRoot.has(path) && !sourcePath.test(path) && !(path.startsWith('public/')&&mediaPath.test(path.slice(7)))) fail(`Unreviewed tracked path: ${path}`)
    if(/\.(?:[mc]?js|tsx?|[ya]ml|json|md|html)$/i.test(path) && path!=='scripts/audit-release.mjs') {
      const content=execFileSync('git',['cat-file','blob',object],{encoding:'utf8',maxBuffer:8*1024*1024})
      if(credentialPatterns.some(pattern=>pattern.test(content))) fail(`Possible credential in tracked content: ${path}`)
    }
  }
  console.log(`Tracked paths checked: ${tracked.length}`)
}

let count=0
for await(const path of files()) {
  count++
  if(!mediaPath.test(path)&&!documentPath.test(path)&&!generatedPath.test(path)) fail(`Unexpected release path: ${path}`)
  if(generatedPath.test(path)||documentPath.test(path)) {
    if(/\.(?:css|js|html|xml|txt)$/.test(path)) {
      const content=await readFile(join(root,path),'utf8')
      if(credentialPatterns.some(pattern=>pattern.test(content))) fail(`Possible credential in release content: ${path}`)
      if(/(?:<script[^>]+src=|<link[^>]+href=)["'](?:https?:)?\/\//i.test(content.replaceAll(/<link[^>]+rel="canonical"[^>]*>/gi,''))) fail(`Unexpected remote script or stylesheet: ${path}`)
    }
  }
}
await readFile(join(root,'index.html'))
console.log(`Release files checked: ${count}. Review asset rights and the résumé separately before publishing.`)
