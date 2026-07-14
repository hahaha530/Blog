# Guide: Coding

编码指南。Agent 专注读此文档完成编码任务。

---

## 技术栈

- **框架**: Astro 6.3
- **语言**: TypeScript (strict)
- **样式**: 原生 CSS（组件内 scoped）
- **内容**: Content Collections + Markdown

---

## 接口定义

### 文章数据结构

```typescript
// src/content.config.ts
interface Post {
  id: string;           // 文件名（如 "hello-world"）
  title: string;
  description: string;
  pubDate: Date;
  tags: string[];
}
```

### 组件 Props

```typescript
// layouts/BaseLayout.astro
interface BaseLayoutProps {
  title: string;
  description?: string;
}

// 文章卡片（建议提取）
interface PostCardProps {
  title: string;
  description: string;
  pubDate: Date;
  slug: string;
  tags: string[];
}
```

---

## 模块划分

### 当前结构

```
src/
├── layouts/
│   └── BaseLayout.astro    # 全局布局
├── pages/
│   ├── index.astro         # 首页
│   ├── about.astro         # 关于
│   ├── search.astro        # 搜索
│   ├── posts/[slug].astro  # 文章详情
│   └── tags/               # 标签相关
└── content/
    └── posts/              # 文章数据
```

### 建议提取的组件

| 组件 | 当前位置 | 建议位置 | 复杂度 |
|------|---------|---------|--------|
| PostCard | index.astro (内嵌) | components/PostCard.astro | 低 |
| TagBadge | tags/index.astro (内嵌) | components/TagBadge.astro | 低 |
| NavHeader | BaseLayout.astro (内嵌) | components/NavHeader.astro | 低 |
| SearchBox | search.astro (Pagefind) | components/SearchBox.astro | 中 |

---

## 分步实现顺序

### 新增功能的一般流程

1. **规划**
   - 查看 docs/planning.md 确认需求
   - 评估是否需要调整设计系统

2. **技术选型**（如需新依赖）
   - 查看 docs/tech-decision.md 了解现有选型
   - 评估新方案，必要时更新 tech-decision.md

3. **实现**
   - 修改/创建页面文件
   - 如需新组件，先提取到 components/
   - 更新样式（使用现有 Token）

4. **验证**
   - `npm run dev` 本地验证
   - `npm run build` 构建验证
   - 检查控制台无错误

5. **文档**
   - 更新 AGENTS.md（如有新坑或新命令）
   - 更新 CHANGELOG.md
   - 记录到 trace.md

---

## 胶水编程参考

可以借鉴的开源项目：

| 项目 | 可学习点 | 链接 |
|------|---------|------|
| Astro 官方博客模板 | Content Collections 用法 | github.com/withastro/astro/tree/main/examples/blog |
| Dan Abramov 博客 | 文章排版、代码块样式 | overreacted.io |
| Josh Comeau 博客 | 中文友好排版 | joshwcomeau.com |

---

## 编码检查清单

- [ ] TypeScript 无错误
- [ ] 使用现有 Token（不硬编码颜色/间距）
- [ ] 组件 Props 有接口定义
- [ ] 动态路由有 getStaticPaths()
- [ ] 客户端代码用 `<script>` 或 `client:load`
- [ ] 构建通过（`npm run build`）

---