# Giscus 评论系统总方案

## 1. 目标与边界

**目标**：为 Astro 博客添加基于 GitHub Discussions 的评论系统，支持访客通过 GitHub 账号发表评论和表情反应。

**边界**：
- 仅对博客文章页（`/posts/*`）启用
- 文档（`/docs/*`）、工具（`/tools/*`）、游戏（`/games/*`）、首页、归档等页面不启用
- 不引入 React、不增加构建时依赖
- 数据存储于 GitHub Discussions，不引入数据库

## 2. 项目差异化分析

本项目与常见 Astro 博客的关键差异：

| 差异点 | 本项目现状 | 对 Giscus 的影响 |
|--------|-----------|----------------|
| 暗色主题 | 已有完整 `data-theme` 切换逻辑，全局 CSS 变量驱动 | Giscus iframe 必须通过 `postMessage` 同步主题，否则会出现明暗不一致 |
| 已有占位组件 | `src/components/Comments.astro` 已存在，但 props 未用、配置为假数据 | 复用该组件，改造为真 Giscus，避免新建文件 |
| 页面类型丰富 | 除文章外还有 docs/wiki、工具、游戏、日常等 | 必须按页面类型控制启用/禁用，不能全局注入 |
| 音乐播放器 + 阅读进度 | 已有多个客户端 JS 模块 | Giscus 的懒加载和主题监听需与现有模块协调，避免内存泄漏 |
| 部署目标 | GitHub Pages 静态托管 | 评论系统必须纯客户端运行，不能依赖服务端渲染 |
| View Transitions | 当前未启用（`astro.config.mjs` 无 `viewTransitions`） | 当前无需处理 `astro:page-load`，但方案需预留兼容，防止未来启用后评论残留 |

## 3. 整体架构

```
src/
├── utils/
│   └── giscus.ts              # 构建时读取 .env，提供类型安全配置
├── components/
│   └── Comments.astro         # 评论组件
│       ├── Props: slug, title, enabled?
│       ├── enabled=false → 不渲染
│       ├── 构建时注入 data- 属性
│       └── 客户端：动态加载 + 主题同步 + 清理
src/pages/
├── posts/[slug].astro         # 传入 Comments props
└── ...                        # 其他页面不引入 Comments
```

**数据流**：
1. 构建阶段：`getGiscusConfig()` 从 `import.meta.env` 读取配置，传给 `Comments` 组件
2. 渲染阶段：`Comments` 输出占位 `<div class="giscus">` 和内联 `<script>`，用 `define:vars` 注入配置
3. 客户端：脚本创建 Giscus `<script>` 标签并 append，监听主题变化通过 `postMessage` 更新 iframe

## 4. 实施步骤

### Step 1：环境变量与配置层

**文件**：
- 新建 `.env`（本地真实值，不提交）
- 新建 `.env.example`（模板，已生成）
- 新建 `src/utils/giscus.ts`（配置读取，已生成）

**逻辑**：
- 定义 `GiscusConfig` 接口
- `getGiscusConfig()` 读取 4 个必填 env 变量，缓存结果
- 缺失时构建时报错，避免带假值上线

### Step 2：改造 Comments 组件

**文件**：`src/components/Comments.astro`（覆盖现有）

**Props 设计**：
```ts
interface Props {
  slug: string;
  title: string;
  enabled?: boolean; // 默认 true，false 时完全不渲染
}
```

**模板结构**：
- `enabled === false` → 返回空
- 渲染容器 `<div class="giscus">`
- 使用 `define:vars` 将配置传给内联脚本（Astro 特有方式，避免运行时重复读取 env）

**客户端逻辑**：
1. `loadGiscus()`：清空容器 → 创建 script → 设置 data- 属性 → append
2. 初始加载调用一次
3. **View Transitions 兼容**：监听 `astro:page-load`，重新调用 `loadGiscus()`（即使当前未启用，也应预留，防止未来开启后评论残留）
4. **主题同步**：监听 `document.documentElement` 的 `data-theme` 属性变化，通过 `postMessage` 通知 iframe

### Step 3：文章页接入

**文件**：`src/pages/posts/[slug].astro`

**改动**：
- 现有 `<Comments />` 改为 `<Comments slug={post.id} title={post.data.title} enabled={true} />`

### Step 4：GitHub 侧配置

1. 目标仓库开启 Discussions
2. 安装 Giscus App，授权管理仓库
3. 访问 `giscus.app`，填写配置并生成配置代码
4. 将 `repo-id`、`category-id` 等填入 `.env`

## 5. 技术细节

### 5.1 配置层设计

```ts
// src/utils/giscus.ts
export interface GiscusConfig {
  repo: string;           // PUBLIC_GISCUS_REPO
  repoId: string;         // PUBLIC_GISCUS_REPO_ID
  category: string;       // PUBLIC_GISCUS_CATEGORY
  categoryId: string;     // PUBLIC_GISCUS_CATEGORY_ID
  mapping: 'pathname';    // 固定 pathname
  strict: '0';
  reactionsEnabled: '1';
  emitMetadata: '0';
  inputPosition: 'bottom';
  theme: string;          // 初始主题，由组件运行时决定
  lang: 'zh-CN';
  loading: 'lazy';
}
```

- 必填字段在构建时校验，缺失则抛错
- 缓存结果，避免重复解析 env

### 5.2 Comments.astro 关键代码结构

```astro
---
import { getGiscusConfig } from '../utils/giscus';
interface Props { slug: string; title: string; enabled?: boolean; }
const { slug, title, enabled = true } = Astro.props;
if (!enabled) return;
const config = getGiscusConfig();
---

<div class="giscus"></div>

<script define:vars={{ ...config, slug, title }}>
  // 读取当前主题，避免 iframe 闪白
  const currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark_dimmed' : 'light';
  
  function loadGiscus() {
    const container = document.querySelector('.giscus');
    if (!container) return;
    container.innerHTML = ''; // 清理旧实例，兼容 View Transitions
    
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    
    // 设置所有 data- 属性
    script.dataset.repo = config.repo;
    script.dataset.repoId = config.repoId;
    script.dataset.category = config.category;
    script.dataset.categoryId = config.categoryId;
    script.dataset.mapping = 'pathname';
    script.dataset.strict = '0';
    script.dataset.reactionsEnabled = '1';
    script.dataset.emitMetadata = '0';
    script.dataset.inputPosition = 'bottom';
    script.dataset.theme = currentTheme; // 初始主题
    script.dataset.lang = 'zh-CN';
    script.dataset.loading = 'lazy';
    
    container.appendChild(script);
  }
  
  // 首次加载
  loadGiscus();
  
  // 兼容 View Transitions：路由切换后重载
  document.addEventListener('astro:page-load', loadGiscus);
  
  // 主题同步
  const observer = new MutationObserver(() => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark_dimmed' : 'light';
    const iframe = document.querySelector('iframe.giscus-frame');
    if (iframe?.contentWindow) {
      iframe.contentWindow.postMessage(
        { giscus: { setConfig: { theme } } },
        'https://giscus.app'
      );
    }
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
</script>

<style>
  .giscus { width: 100%; margin-top: 2rem; }
  .giscus-frame { width: 100%; }
</style>
```

### 5.3 主题映射策略

本站使用 `light` / `dark` 两个值。
Giscus 内置主题选择：
- 亮色：`light`
- 暗色：`dark_dimmed`（比纯 `dark` 更柔和，与本站暗色背景更协调）

**为什么不直接用本站 CSS 变量？**
Giscus 运行在 iframe 里，外部样式无法穿透，必须使用 Giscus 支持的主题或自定义 CSS URL。内置主题足够覆盖，无需额外定制 CSS 文件。

### 5.4 懒加载与闪烁

- `data-loading="lazy"` 延迟到滚动到附近才加载 iframe，减少首屏 JS 执行
- 在创建 script 之前就计算 `currentTheme` 并写入 `data-theme`，确保 iframe 首次加载即使用正确主题
- 首次加载前的空白区域可用 CSS 背景色模拟，避免大面积空白

## 6. 关键坑与应对

| 坑 | 表现 | 应对 |
|----|------|------|
| **View Transitions 评论残留** | 从文章 A 导航到文章 B，评论区仍显示 A 的评论 | `loadGiscus()` 开头 `container.innerHTML = ''` 清空旧实例；监听 `astro:page-load` 重载 |
| **暗色主题闪烁** | 打开暗色模式站点，评论区先亮后暗 | 在 `document.createElement('script')` 之前就计算当前主题，写入 `data-theme` |
| **lazy 下 postMessage 失效** | 快速切换主题时 iframe 还没出现，postMessage 被忽略 | `MutationObserver` 里先检查 `iframe.giscus-frame` 是否存在，不存在则跳过；等滚动加载后再手动触发一次主题更新 |
| **pathname 映射与 slug 变更** | 修改文章 slug 后旧评论丢失 | 保持现有 slug 策略不变（含日期前缀），不以后台路径为唯一标识 |
| **配置值缺失导致构建失败** | env 未配置时构建成功但运行时空白 | `getGiscusConfig()` 在构建时校验，缺失必填项直接抛错 |
| **Giscus 未安装报错** | 浏览器控制台提示 "giscus is not installed on this repository" | 检查 GitHub 仓库是否开启 Discussions，Giscus App 是否已安装并授权 |

## 7. 影响范围

**修改的文件**：
- `src/components/Comments.astro`（覆盖）
- `src/pages/posts/[slug].astro`（1 行改动）
- 新建：`.env`、`.env.example`、`src/utils/giscus.ts`

**不动的文件**：
- `src/pages/docs/[...slug].astro`
- `src/pages/tools/*.astro`
- `src/pages/games/*.astro`
- `src/layouts/BaseLayout.astro`
- `astro.config.mjs`

**CSS 影响**：
- 仅新增 `.giscus` 相关样式，不影响现有设计系统 Token

## 8. 验收标准

1. **构建通过**：`npm run build` 成功，无 env 缺失报错
2. **文章页显示**：`/posts/*` 页面底部出现评论区，未登录时显示 "Sign in with GitHub"
3. **GitHub 登录**：点击登录后能授权并发表评论
4. **表情反应**：能在评论上添加 👍 等反应
5. **暗色同步**：切换主题时评论区颜色同步更新，无闪烁
6. **路由兼容**：从文章 A 点击链接到文章 B，评论区显示 B 的内容，无 A 的残留
7. **其他页面干净**：首页、文档、工具、游戏页无评论组件
8. **GitHub 侧可见**：对应路径的 Discussion 自动创建，可在仓库 Discussions 列表看到

## 9. 回滚方案

**完全移除**：
1. 删除 `.env` 中 GISCUS_* 变量
2. 删除 `src/utils/giscus.ts`
3. 将 `src/components/Comments.astro` 恢复为占位版本（或删除）
4. 将 `src/pages/posts/[slug].astro` 中 `<Comments ... />` 移除或注释

**数据保留**：
- GitHub 仓库中的 Discussions 不会自动删除，需手动清理或保留作为历史记录
- 不涉及用户数据迁移，因为评论本就存在 GitHub

## 10. 待确认事项

1. **评论范围**：是否仅对 `posts/[slug]` 启用？`/daily/*` 日常页面是否也需要评论？
2. **`site` 配置**：`astro.config.mjs` 中 `site` 当前为 `http://localhost:4321`，部署到 GitHub Pages 前需要替换为真实 URL（如 `https://username.github.io/repo`），这会影响 Giscus 的 `pathname` 映射。是否现在一起修正？
3. ** Discussions 分类**：是否创建新分类（如 "Blog Comments"）还是直接使用默认 "Announcements"？
4. **输入框位置**：`data-input-position="bottom"`（底部输入）还是 `top"`（顶部输入）？

---

*本方案基于 Giscus 官方文档及多个 Astro 博客集成实践编写，结合本项目现有组件、主题系统和页面结构定制。*
