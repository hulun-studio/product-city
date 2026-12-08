import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { staticPages } from './scripts/static-pages.ts'

export default defineConfig({
  base: process.env.PRODUCT_CITY_BASE || '/',
  plugins: [react(), tailwindcss(), staticPages()],
  server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/*.pdf', '**/*.docx', '**/carpet/**', '**/RenderPilot/**', '**/after-gallery/**', '**/Dustling_Town/**', '**/DUSTLING_TOWN_PLAN.md', '**/review/**', '**/车宠Agent*', '**/个人照片*', '**/小红书*', '**/AI先锋*', '**/3D打印实验室*', '**/风格参考*'] } },
})
