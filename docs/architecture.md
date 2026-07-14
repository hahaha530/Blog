# Architecture

文件结构、关键入口、业务链路、运行逻辑。

---

## 文件结构（现状）

```
git实验/
│
├── src/
│   ├── content/
│   │   ├── posts/              # 博客文章 *.md
│   │   │   ├── hello-world.md
│   │   │   ├── typescript-notes.md
│   │   │   └── vscode-tips.md
│   │   └── content.config.ts   # Content Collections 配置
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro    # 全局布局（header + main + footer）
│   │
│   ├── pages/
│   │   ├── index.astro         # 首页（文章列表）
│   │   ├── about.astro         # 关于页
│   │   └── posts/
│   │       └── [slug].astro    # 文章详情（动态路由）
│   │
│   ├── components/             # 组件
│   │   └── AudioPlayer.astro   # 音乐播放器
│   └── styles/                 # 待扩展
│
├── docs/                       # 文档目录
├── design/                     # 设计资源
│   └── 白板.json               # 设计 Token
├── public/                     # 静态资源
│   └── images/                 # 文章图片
│
├── astro.config.mjs            # Astro 配置
├── package.json                # 依赖 + 构建脚本
├── tsconfig.json               # TypeScript 配置
│
├── AGENTS.md                   # AI 入口
├── trace.md                    # Agent 操作记录
├── CHANGELOG.md                # 版本变更
└── README.md                   # 人类入口（待创建）
```

---

## 关键入口

| 文件 | 作用 | 何时修改 |
|------|------|---------|
| `astro.config.mjs` | Astro 配置、集成 | 添加新功能时 |
| `src/content.config.ts` | Content Collections schema | 添加新字段时 |
| `src/layouts/BaseLayout.astro` | 全局布局、CSS Token | 修改全局样式时 |
| `src/pages/index.astro` | 首页逻辑 | 修改文章列表展示时 |
| `src/components/AudioPlayer.astro` | 音乐播放器 | 修改播放器行为时 |
| `package.json` | 依赖、构建脚本 | 添加依赖或构建命令时 |

---

## 业务链路

### 文章浏览链路

```
首页 (index.astro)
    │
    └── 点击文章卡片
            └── 跳转到 /posts/[slug]/
                    └── [slug].astro 渲染文章详情
```

### 音频播放链路

```
BaseLayout.astro 引入 AudioPlayer
    │
    └── 页面加载时初始化播放器
            └── 用户可播放/暂停/切换歌曲
```

### 构建链路

```
npm run build
    │
    └── astro build
            └── 静态生成所有页面 → dist/
```

---

## 文件命名规范

### Astro组件

| 类型 | 命名 | 示例 |
|------|------|------|
| 页面 | 小写/kebab-case | index.astro, about.astro, [slug].astro |
| 布局 | PascalCase | BaseLayout.astro |
| 组件 | PascalCase | PostCard.astro, TagBadge.astro |

### 内容文件

| 类型 | 命名 | 示例 |
|------|------|------|
| 博客文章 | kebab-case.md | hello-world.md, typescript-notes.md |
| 配置文件 | kebab-case.config.ts | content.config.ts |

## 特殊约定

1. **文章frontmatter**: 必须包含 title, description, pubDate
2. **样式内嵌**: 当前样式写在组件内，可后续提取到 `src/styles/`
3. **组件提取**: 可将 PostCard 等提取到 `src/components/`

## 检查清单

- [x] 目录结构已创建
- [x] 关键入口已列出
- [x] 业务链路已描述
- [x] 命名规范已明确
- [x] 特殊约定已说明

---