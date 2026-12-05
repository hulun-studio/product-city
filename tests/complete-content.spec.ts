import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const cases=[
  ['architecture','社区生活服务场景规划与体验设计','方案与推演'],
  ['renderpilot','建筑 AI 渲染工作流工具','Prompt 变量'],
  ['after-gallery','数字展览归档平台','归档结构'],
  ['fabrication-lab','数字建造与 3D 打印实践','样件观察'],
  ['media','把 AI 出图变成可跟做的建筑教程','笔记与数据'],
] as const

test('快速作品集按 CarPet、ULL、RenderPilot 排序，补充项目和实践独立分组',async ({page})=>{
  await page.goto('./#/work')
  await expect(page.locator('.work-grid h3')).toHaveText(['CarPet Agent','ULL','RenderPilot'])
  await expect(page.getByRole('link',{name:'下载简历'})).toHaveAttribute('download','胡伦-产品岗位简历.pdf')
  await expect(page.getByRole('link',{name:'邮件联系'})).toHaveAttribute('href',/^mailto:/)
  await expect(page.getByRole('region',{name:'补充产品项目'}).getByRole('link')).toContainText('After Gallery')
  await expect(page.getByRole('region',{name:'跨学科实践'}).getByRole('link')).toHaveCount(2)
})

test('五个案例支持直接刷新、移动阅读、真实素材加载和放大',async ({page})=>{
  await page.setViewportSize({width:390,height:844})
  for(const [id,title,section] of cases) {
    await page.goto(`./#/work/${id}`)
    await page.reload()
    await expect(page.getByRole('heading',{level:1})).toContainText(title)
    await expect(page.getByRole('article')).toBeVisible()
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390)
    const lead=page.locator('.study-figure--lead button')
    await lead.click()
    const dialog=page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    expect(await dialog.locator('img').evaluate(img=>img instanceof HTMLImageElement ? img.decode().then(()=>img.naturalWidth) : 0)).toBeGreaterThan(0)
    await page.keyboard.press('Escape')
    await expect(lead).toBeFocused()
    await page.getByRole('link',{name:section,exact:true}).click()
    await expect(page.locator('section:focus')).toBeVisible()
  }
})

test('个人页有真实经历和照片，简历下载是可读取 PDF',async ({page})=>{
  await page.goto('./#/about')
  await expect(page.getByRole('heading',{name:/胡伦/})).toBeVisible()
  await expect(page.getByRole('heading',{name:/元象建筑事务所/})).toBeVisible()
  await expect(page.getByRole('link',{name:'邮件联系'})).toHaveAttribute('href',/^mailto:[^\s@]+@[^\s@]+$/)
  expect(await page.getByRole('img',{name:'胡伦个人照片'}).evaluate(img=>img instanceof HTMLImageElement ? img.decode().then(()=>img.naturalWidth) : 0)).toBeGreaterThan(0)
  const ready=page.waitForEvent('download')
  await page.getByRole('link',{name:'下载产品岗位简历'}).click()
  const download=await ready
  expect(download.suggestedFilename()).toBe('胡伦-产品岗位简历.pdf')
  const bytes=await readFile(await download.path())
  expect(bytes.subarray(0,5).toString()).toBe('%PDF-')
})

test('剪贴板不可用时案例链接可手动复制',async ({page})=>{
  await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:undefined}))
  await page.goto('./#/work/architecture')
  await page.getByRole('button',{name:'复制案例链接'}).click()
  const link=page.getByRole('textbox',{name:'长按或选中复制链接'})
  await expect(link).toBeFocused()
  await expect(link).toHaveValue(/(?:#\/work\/architecture|\/work\/architecture\/)$/)
  await expect(page).toHaveTitle(/ULL/)
})
