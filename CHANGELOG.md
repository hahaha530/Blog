# CHANGELOG

博客项目变更记录。

## [1.3.0] - 2025-05-23 (迭代调优)

### Changed

- 优化音乐播放器进度条拖动功能（支持全局拖动）
- 音量控制添加数字显示
- 添加多种动画效果提升交互体验

### Removed

- 搜索功能（Pagefind）
- 标签系统（/tags 页面及子页面）

### Added

- 项目初始化：使用 Astro minimal 模板创建
- 基础布局：BaseLayout.astro（header + nav + main + footer）
- 首页：文章列表展示，卡片样式
- 文章详情页：动态路由 [slug].astro
- 标签系统：
  - 标签列表页 /tags
  - 单标签文章列表页 /tags/[tag]
- 关于页 /about
- 示例文章：
  - hello-world.md（随笔）
  - typescript-notes.md（技术笔记）
  - vscode-tips.md（效率工具）
- 设计系统：
  - 中文字体（Noto Sans SC / Noto Serif SC）
  - 颜色Token（CSS变量）
  - 卡片样式、hover效果
- 文档：
  - docs/tech-decision.md（技术选型记录）
  - docs/design-system.md（设计系统）
  - docs/file-structure.md（文件结构规划）
  - AGENTS.md（AI上下文）
  - README.md（项目说明）
  - design/白板.json（设计Token JSON）
  - CHANGELOG.md（本文件）
- 搜索功能（Pagefind）：
  - 导航栏搜索入口按钮（右侧）
  - 搜索结果页 /search，Pagefind 内置搜索框
  - 构建时自动生成搜索索引
  - 支持中文搜索（zh-cn）

### Fixed

- 修复 Astro 6 Content Collections API适配：
  - config.ts → content.config.ts
  - 添加 loader: glob() 配置
  - post.slug → post.id
  - post.render() → render(post) 函数导入
- 修复动态路由参数：params.slug 使用 post.id
- 修复标签页导入路径：../layouts → ../../layouts

### Technical Notes

- Astro 6.3.5
- @astrojs/mdx 集成
- TypeScript strict 模式
- 原生CSS（scoped样式）
- Content Collections Schema验证
- Pagefind 1.5.2（搜索索引，支持中文）

## [1.1.0] - 2025-05-19 (搜索功能迭代)

### Added

- 导航栏搜索入口按钮（右侧）
- /search 页面，集成 Pagefind UI
- 构建时自动生成搜索索引（pagefind --site dist）
- 支持中文搜索（zh-cn）

### 搜索说明

- 点击导航栏搜索图标 → 跳转到 /search 页面
- Pagefind 自带搜索框和结果展示
- 搜索索引在构建时自动生成
- 支持中文关键词搜索

## [1.2.0] - 2025-05-23 (音乐播放器迭代)

### Added

- 音乐播放器组件 (`components/AudioPlayer.astro`)
- 原生 Audio API 实现，无第三方依赖
- 功能：
  - 播放/暂停、上一首/下一首
  - 进度条拖动
  - 音量控制、静音切换
  - 播放列表展示
  - 迷你控制条 + 展开面板
- 浮动播放器：页面右下角固定定位
- 播放列表演示曲目（可自定义）
- 响应式设计（移动端适配）

### Technical Notes

- 纯原生 JavaScript（无框架依赖）
- CSS 变量复用设计系统 Token
- 音频文件目录：`public/audio/`

## [1.2.1] - 2025-05-23 (迭代调优)

### Fixed

- 修复搜索页 `<main>` 标签嵌套问题（BaseLayout + search.astro）
- 修复 Pagefind 构建时 Vite 无法解析 `/pagefind/pagefind-ui.js` 的问题
  - 配置 `vite.build.rollupOptions.external` 排除 Pagefind 路径
  - 使用动态导入 `import()` 替代静态导入
- 添加开发模式提示：搜索功能需构建后才能使用

### Technical Notes

- Pagefind 在开发模式下不可用（`npm run dev`）
- 必须运行 `npm run build` 构建后才能使用搜索
- 预览使用 `npm run preview`