# PRODUCT CITY

胡伦的互联网产品作品集。本地预览包含产品浮岛、快速作品集、七个项目详情和关于我。

版本变更见 [CHANGELOG.md](CHANGELOG.md)。发布入口、环境设置与公网验收见 [DEPLOYMENT.md](DEPLOYMENT.md)。

## 本地运行

使用 Node.js 24 LTS 和 pnpm 11。本轮用 Node.js 24.17.0 与 pnpm 11.5.3 验证。

```powershell
pnpm install --frozen-lockfile
pnpm dev --port 4173 --strictPort
pnpm typecheck
pnpm build
pnpm test
```

浏览器打开 `http://127.0.0.1:4173/#/city`，快速作品集为 `/#/work`，CarPet 深链为 `/#/work/carpet`。Playwright 默认使用系统 Chrome，设置 `PRODUCT_CITY_BROWSER=msedge` 可验证 Edge。设置 `PRODUCT_CITY_TEST_URL` 可复用指定地址上的站点。

本地验收入口为 `/#/work/architecture`（ULL）、`/#/work/renderpilot`、`/#/work/after-gallery`、`/#/work/fabrication-lab`、`/#/work/media` 和 `/#/about`。快速作品集与关于我可下载为本地验收整理的简历。

城市默认约 150 秒顺时针转一圈。手势、悬停和项目摘要会暂停旋转，退出后空闲约 5 秒恢复。也可用镜头栏手动暂停或恢复。支持左键拖动旋转、滚轮缩放、右键平移和触控。Esc 关闭摘要，复位按钮回到全景。手机初次打开进入快速作品集，可主动进入城市。系统减动设置开启后，默认停用环境动效和自动旋转。

## 编辑内容和模型

- `src/content/projects.ts` 管理两个模式共用的项目 ID、摘要、角色、状态和关键证据。快速作品集的推荐顺序在 `src/features/portfolio/Portfolio.tsx`。`src/content/carpet-case.ts` 管理 CarPet 的流程和验证指标。其他案例的图片来源与说明在 `src/content/case-materials.ts`，正文和构图在 `src/features/portfolio/ProjectStories.tsx`。
- 浮尘小镇的独立案例路径为 `/work/dustling-town/`。角色、世界观、镜号及修订配对在 `src/content/dustling-town.ts`，页面构图在 `src/features/portfolio/DustlingTownStory.tsx`。本站图片采用 `public/images/dustling-town/` 下的 WebP 展示版、预览版和精选封面。增补静帧时核对镜号与修改前文件，更新相应图注和制作状态。
- `src/features/city/layout.ts` 管理建筑原点、占地、标签锚点和相机取景。`buildings/designs.ts` 保存各建筑的原创程序化几何，`site/Terrain.tsx` 管理岩体、草地与固定景观。`site/paths.ts` 与 `site/Life.tsx` 分别管理步行曲线和实例化动态元素。
- 需要替换建筑时，将已确认可展示的原创 GLB 放进 `public/models`，再为相应地块配置 `model: 'your-building.glb'`。一单位对应一米、Y 轴向上，模型原点对齐入口附近首层地坪。模型替换后可单独重调占地和镜头。首次装载及资源失败时使用原程序化建筑。若启用 Draco，请将匹配解码器放到 `public/models/draco`。
- `public/images` 存放经过裁切和优化的展示图。换图时同步更新 `src/content/case-materials.ts` 中的来源说明、图注和替代文字。已采用轻量预览的图同时更新 `-preview.webp`，保留原尺寸图供放大。`public/images/share.jpg` 是 1200 × 630 的分享图。
- `public/files/hu-lun-resume.pdf` 是网站提供下载的简历，邮箱在 `src/content/contact.ts` 中配置。替换前检查文件内容、附件和个人信息，确认可公开范围。保留简历文件路径可兼容已有链接。

## 验收生产产物

```powershell
pnpm typecheck
pnpm build
pnpm audit:release
pnpm preview --port 4180 --strictPort
```

生产预览 `http://127.0.0.1:4180/`。旧 Hash 链接仍可用。正式分享使用生成的静态入口，例如 `/work/carpet/`。静态主机应提供目录下的 `index.html` 及根目录 `404.html`，同时保留原始资源路径。

## GitHub Pages 发布准备

核定素材后提交，使用 `pnpm audit:release --tracked` 检查 Git 暂存内容与构建产物。发布由 GitHub Pages 工作流从默认分支手动触发。更新、重发、回退与独立部署步骤见 [部署与维护](DEPLOYMENT.md)。
