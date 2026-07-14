# Giscus 评论系统集成方案

## 目标

为 Astro 博客添加 Giscus 评论，仅影响博客文章，不影响工具/游戏/文档。

## 当前状态

已发现：
- `src/components/Comments.astro` 存在，但参数未用，配置为占位符
- `src/pages/posts/[slug].astro` 已引入 `Comments`，但未传入 props
- `src/pages/docs/[...slug].astro` 未引入评论
- 无 `.env` 文件，无构建时配置读取

## 方案

### 1. 环境变量配置（`.env.example`）

创建 `.env.example` 作为模板，包含 Giscus 所需 4 个核心变量。

### 2. 类型安全配置层（`src/utils/giscus.ts`）

构建时读取 `import.meta.env`，提供 `getGiscusConfig()`，避免每个组件重复读取。

### 3. 改造 `Comments` 组件

- Props 接口：`slug` + `title` + 可选 `enabled`
- 构建时注入 data 属性
- 保留动态加载 + 主题同步
- 非文章页面传入 `enabled={false}` 不渲染

### 4. 文章页面接入

`src/pages/posts/[slug].astro` 传入实际 props。

### 5. 部署要求

- 需 GitHub 仓库开启 Discussions
- 需在 `giscus.app` 生成配置并填入 `.env`

## 影响范围

仅修改：
- `.env.example`
- `src/utils/giscus.ts` (新建)
- `src/components/Comments.astro`
- `src/pages/posts/[slug].astro`

不影响工具、游戏、文档。

## 待确认

1. 评论仅文章需要，还是其他页面也需要？
2. `.env` 是否创建（含真实值）还是仅 `.env.example`？
3. 是否需要对 `site` 做公开 URL 替换？

---

**该方案仅写入文件，不执行修改。**
