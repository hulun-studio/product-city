# PRODUCT CITY 部署与维护

## 首次发布

1. 确认目标 GitHub 账户或组织、仓库名和公开素材范围。建议仓库名 `product-city`。使用只含核准文件的发布目录，检查 `git diff --cached --name-only`，已有远程仓库还需审查可达分支、标签与提交历史。
2. Windows 可在 PowerShell 执行 `winget install --id GitHub.cli -e` 安装 GitHub CLI，开启新终端后运行 `gh auth login --hostname github.com --git-protocol https --web`。在浏览器完成登录与授权，再运行 `gh auth status --hostname github.com`。也可用 GitHub 网页创建空仓库，再用 Git Credential Manager 完成交互认证。使用 GitHub 提供的隐私提交邮箱可防止个人邮箱被写入 Git 历史。[GitHub CLI 登录](https://cli.github.com/manual/gh_auth_login) · [GitHub 提交邮箱](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address)
3. 在发布目录完成类型检查、构建和 `pnpm audit:release --tracked`，提交批准的快照并推送到确认的目标。仓库公开时，其提交文件与历史均可访问。原始资料、评审记录和本地配置保留在资料目录。
4. 打开仓库 **Settings → Pages**，将 **Build and deployment → Source** 设为 **GitHub Actions**。在 **Actions** 打开 **Build and release PRODUCT CITY**，选默认分支并勾选 `publish`，启动正式发布。推送和拉取请求会运行校验，正式发布使用手动入口。运行通过后，以部署任务返回的 `page_url` 为准。[GitHub Pages 发布源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [自定义 Pages 工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
5. 按下面的矩阵实测公开站点。记录部署运行链接、部署提交 SHA、验证日期和未测项。对通过公网验收的部署提交创建 `v1.0.0` 标签，并在发布说明填写经验证的链接。

## 公网验收矩阵

| 检查 | 操作与通过条件 |
| --- | --- |
| 域名与 HTTPS | 无登录、无痕窗口打开实际 `page_url`。检查证书、最终 HTTPS 地址和初始 HTTP 是否跳转。确认根入口出现可用的城市或快速模式。 |
| 快速作品集与关于我 | 打开 `work/` 和 `about/` 并刷新。检查精选项目、封面、简历和联系入口。 |
| 七个案例 | 分别打开 `work/carpet/`、`work/architecture/`、`work/renderpilot/`、`work/after-gallery/`、`work/fabrication-lab/`、`work/media/` 与 `work/dustling-town/`。逐页刷新、返回作品集、复制链接，并把复制的地址放入新的匿名窗口。保留用户已收藏的旧 Hash 深链。 |
| 浮尘小镇 | 从快速作品集第四张精选封面和浮岛记忆造物工坊进入。核对角色与场景原图、28 个规划镜位、16 个有图镜位、08 号双画面、AI 工作流、修订前后对照及移动端操作。 |
| 城市与降级 | 打开 `city/`，检查建筑点选、自动旋转暂停与恢复、平移和缩放。有条件时在禁用 WebGL 的浏览器复测降级及案例可用性。 |
| 资源与简历 | 用开发者工具记录资源请求，无 404、混合内容或阻塞渲染的外部资源。打开案例原尺寸图片与 `files/hu-lun-resume.pdf`，检查下载后可读。浮岛程序化生成，浏览器从本地系统字体栈渲染。 |
| SEO 与分享 | 查看公开 HTML 的标题、favicon、canonical、OG 标题和图像 URL。向自己发送已确认的公开链接，核对实际客户端卡片是否加载。 |
| 错误页 | 打开一个不存在的路径，核对 HTTP 404、页面提示与返回入口。 |

有公开地址后也可用 Playwright 复测。把实际站点基地址填入 `PRODUCT_CITY_TEST_URL`，保留结尾斜线，再执行 `pnpm test`。真机与分享卡另行实际操作。

### 中国大陆网络及微信

建议记录日期时间、城市、运营商、Wi-Fi 或蜂窝、机型、系统、浏览器版本、访问入口、首屏出现时间与错误截图。每条路径用新窗口首访，记录 VPN 或代理状态。当前均为待验证。

| 网络与客户端 | 测试链路 |
| --- | --- |
| 中国移动 · Android Chrome | 公网根地址 → 快速作品集 → CarPet → 简历下载 → 浮岛与项目摘要。 |
| 中国联通 · iOS Safari | 公网根地址 → 快速作品集 → 复制案例 → 在新标签直达并刷新 → 关于我及 PDF。 |
| 中国电信 · 桌面 Chrome 或 Edge | 根地址 HTTPS → 七案直达 → 浮尘小镇对照图与简历 → 桌面浮岛。条件允许时分别测家庭宽带和蜂窝热点。 |
| 微信内置浏览器 · iOS 与 Android | 在私人聊天打开分享链接，记录预览卡、初始显示、横竖滚动、原图打开、案例刷新和简历行为。若微信限制下载，再记录外部浏览器打开的结果。 |

## 内容更新、复发与回退

1. 按 README 定位项目资料。更换案例图片时更新来源、替代文字、轻量预览和原图。替换 PDF 后先在本地下载看一遍，检查可复制文本、嵌入附件和公开联系方式。
2. 运行 `pnpm typecheck`、`pnpm build` 和 `pnpm test`。暂存本次变更并运行 `pnpm audit:release --tracked`。查看 `git diff --cached --name-only`，确认只包含已审查的更改。
3. 更新 `CHANGELOG.md`，推送并查看 GitHub 校验状态。清楚记录公开审核后，运行 Pages 工作流发布，重新验证改动页与核心入口。
4. 需要回退时可用新的提交撤回有问题的变更，经同一流程重新部署。版本标签保留已验收快照以供定位。

浮尘小镇更新后，核对 `src/content/dustling-town.ts` 的镜号、素材来源与状态。补充静帧时同时提供预览和大图，核实修订版本及署名。逐镜脚本、原始生成记录及动态素材可以在需要时留作核验，按确认的范围导出至网站。

## 独立域名与香港静态托管

GitHub Pages 下使用仓库 Pages 设置和 DNS 配置绑定域名，按 GitHub 文档验证域名、启用 HTTPS、确认新根地址和分享元数据。[GitHub 自定义域名](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [HTTPS 设置](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

如果中国大陆实测显示 Pages 访问不稳定，可从同一个已审查提交为香港静态托管重新构建。为独立域名根路径构建时，将 `PRODUCT_CITY_BASE` 设为 `/`，`PRODUCT_CITY_SITE_URL` 设为实际 HTTPS 域名。若主机按子路径提供，则两项应对应同一前缀。将 `dist/` 发布到配置好的静态主机，开启 HTTPS，配置目录 `index.html` 与 `404.html`，重复公网验收矩阵。站点地址变更后更新对外分享入口。
