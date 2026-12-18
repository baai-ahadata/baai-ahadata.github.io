# AhaData Group — group hub

AhaData Group 团队主页：**Aha Data for Aha Moment**。
首页只讲理念：人类手与机器人手、连接指尖的细蓝线，以及线上的光球；下方是 **What we believe**。
Research、Member、Partners 是独立页面，项目与数据内容留在那些页面里。
**Vue 3 + TypeScript + Vite**，MPA。

## 页面

```
/                  首页：理念 hero + What we believe（无页脚）
/research.html     Research（Data）
/member.html       Member
/partners.html     Partners
```

- 首页不放 HumanCOIN / RoboCOIN、数字、指标或具体工作。
- 首页以 `100svh` 为最小高度，常规尺寸下，**What we believe** 无需滚动即可看到。
- 导航为 Home / Research / Member / Partners；首页使用 overlay 导航。
- MPA 站内跳转先覆盖一层纸色 veil；支持 Speculation Rules 的浏览器会预渲染其余页面。
- 首页与三个内页关闭滚动条预留，保持导航和正文对齐。

## 首页结构与效果

- **背景**：浅色主题为暖灰与冷灰的 CSS 渐变，深色同样由 CSS 绘制，均无背景图片。
- **双手**：用 GPT Image 参考 v6 的非对称姿势在白底上重绘，简化皮肤和机械关节的细节。抠出的两张透明图随文字栏收宽，前臂末端渐淡并局部虚化。
- **动效**：两张图解码后才同时显示并开始入场；双手斜向靠近、停稳后细蓝线亮起，白色微光在连线中间渐亮并轻微呼吸。蓝线与微光由页面绘制，支持减少动态效果设置。
- **布局**：左上衬线标题、右上导航，下方保留轻量入口和 What we believe 的三条信念；过矮视口允许滚动，避免截断内容。

## 技术

- Vue 3 `<script setup>` + TypeScript + Vite 6；无 UI 框架、无路由库；scoped CSS + design tokens。
- MPA：`research.html`、`member.html`、`partners.html` 各自有独立的 title / description。
- 自托管字体：Jost（正文 / UI）、Montserrat（字标）、Newsreader（首页 editorial headline），中文回退系统 CJK。
- 深浅色 + 中英双语：`useTheme` / `useI18n`；首页与三个内页共享 `src/styles/editorial.css` 的纸色、标题和间距；详细硬件页保留原有样式。
- 首页图片资源：`public/img/home-v6-diagonal-human.webp`、`public/img/home-v6-diagonal-robot.webp`。两张都在 `index.html` 里 preload；入场前仍以解码完成为准。
- `src/sections/HomeHero.vue` 负责手部两层、蓝线、HTML 光球和按钮动效；`src/sections/HomeBelief.vue` 负责 What we believe。
- `pnpm-workspace.yaml` 允许 esbuild 的安装脚本，保证 CI / 干净安装可构建。

## 运行

需要 Node 20+ 与 pnpm。

```bash
pnpm install
pnpm dev       # 默认 http://127.0.0.1:5180
pnpm build     # vue-tsc --noEmit && vite build → dist/
pnpm preview   # 预览 dist/
```

## 目录

```
index.html                     首页
research.html                  Research
member.html                    Member
partners.html                  Partners
src/
  main.ts                      initTheme / initSeo / mount
  App.vue                      SiteNav + HomeHero + HomeBelief
  content.ts                   首页、研究与合作等双语文案
  members.ts                   成员名录及简介
  pages/                       PageShell / ResearchPage / MemberPage / PartnersPage
  *-main.ts                    research / member / partners / hardware 的 MPA entry
  components/                  SiteNav, SectionHead, WorkText, HardwareDiagram …
  sections/                    HomeHero, HomeBelief 以及其他页面使用的区块
  composables/                 useI18n, useTheme, useReveal, useScrollSpy, useSeo, useSitePath
  styles/                      tokens.css, base.css, home.css
  assets/fonts/                jost / montserrat / newsreader variable woff2
public/
  img/                         home-v6-diagonal-human/robot、标志、Data 说明图、合作方 logo、ego-capture
  favicon.svg
  .nojekyll
vite.config.ts                 base: './' + HTML entries
```

## 内容

- **首页**：`HOME`
  - hero：`kicker`、`titleLines`、`statement`、`artAlt`
  - 按钮：`cta.research`（Research 页）、`cta.member`（Member 页）
  - belief：`title` 与三条 `tenets`
- **Research**：`DATA_HEAD` + `HUMAN_COIN` / `ROBO_COIN`
- **Member**：`MEMBER_GROUPS`
- **Partners**：`PARTNERS`

## 部署

```bash
pnpm build
# 把 dist/ 发布到 GitHub Pages 的 gh-pages 分支（或任意静态托管）
```

- `base: './'`，放在 `/AhaData/` 这类子路径下不用改配置。
- `public/.nojekyll` 已加。
- 线上：https://baai-ahadata.github.io/

## 素材来源

- BAAI 标志来自公开项目页。
- 首页双手图片：基于团队讨论后的手部方向，由 image model 重新生成透明底素材；图片只包含手，标题、正文、按钮、蓝线、光球和背景全部由 HTML / CSS 制作。
- Data 说明图由 HumanCOIN / RoboCOIN 项目资料提供。
- 成员照片来自团队提供的展示表格；缺失的两份简介附公开来源链接。
- 合作方名单与 logo 来自 HumanCOIN / RoboCOIN 项目页的公开合作标识。
- Jost / Montserrat / Newsreader 为 SIL Open Font License；Jost / Montserrat woff2 取自 HumanCOIN 仓库，Newsreader 取自 Google Fonts。
