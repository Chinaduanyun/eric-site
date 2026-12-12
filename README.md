# Eric Ge / 葛铠诚 — 4.0

`site/edition.*` 控制层叠肖像、翻页、原生滚动转场和联系页。远山取自原站 Mindex header，人物来自 contact/portrait 和 contact/2。`site/chapters.js` 按作品顺序提供六个专页的双语文字；`site/app.js` 管理图集、前后切换和下一件作品。点击大图查看原尺寸，Esc 返回。系统开启减少动态效果时保留静态版。

`site/perception.js` 与 `site/perception.css` 实现作品索引和奇迹提问的研究 / 设计 / 开发视角。两张工作流图来自 [奇境绘与奇语述](https://github.com/Chinaduanyun/Miracle-Question-Prompts-Guide)。无 JS 时保留封面和完整画册，三个视角正文全部显示。

中英双语个人作品集。Node 20+ 在构建时生成完整 HTML，不需要运行时框架、包依赖或数据库。直接打开 `dist/index.html` 即可，英文版为同目录 `en.html`。保留 GitHub Pages 子目录和原有章节锚点。旧版基线 `66be4eb`，原项目基于 [Cyprien Jaquier / portfolio](https://github.com/Cyprien-png/portfolio)，保留 MIT 许可。

- `npm test`：构建并检查中英文内容、章节、图集、文件引用及体积预算。
- `npm run build`：生成 `dist/`；正式发布使用干净检出，沿用 `.github/workflows/deploy.yml`。仅在线上构建时可设 `VITE_TRACKER_URL`（必须是可公开的统计地址，不能包含密钥），本地文件不请求统计服务。
- `build.js`：页面结构、导航、工具分组、联系信息和元数据。`site/profile.json`：经历、荣誉、工具，双语字段按中文、英文排列。`site/works.js`：逐个案例的内容、布局与图集。
- `site/style.css`：排版、响应式与减少动态效果。`site/app.js`：菜单、语言锚点、图片对话框。无 JS 仍可阅读、访问项目、展开详情和打开封面图。
- `site/media/`：从原仓库压缩的 WebP。`eric-*` 来自 `backgrounds/career.webp`；项目名对应原项目目录的 hover 图，数字后缀对应经核对的 monitor 图；租赁项目不再混入旧站截图。原始素材在旧提交中。

Mac 离线版：只需将整个 dist 放在同一文件夹，无需安装或启动服务。关闭网页、移除文件夹即可。联系、外部项目和工具官网需要联网。旧文案草稿 `website-text-review.md` 仅作历史记录。
