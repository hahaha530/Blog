# Standards

编码规范：安全、简洁、可迭代。

---

## 开发习惯

### 文章管理

- **文章位置**: `src/content/posts/` 下创建 *.md 文件
- **frontmatter必填**: title, description, pubDate, tags
- **日期格式**: ISO格式 `'2025-05-19'`（会被z.coerce.date()解析）
- **路由**: 文件名自动映射为URL（hello-world.md → /posts/hello-world/）

### 样式习惯

- 样式写在组件内（`<style>`）
- 提取到外部文件需用 `<style>` 引用

---

## 安全规范

### 输入处理

- 用户输入（URL参数、表单）必须验证
- 使用 TypeScript strict 模式捕获类型错误
- Content Collections 的 frontmatter 用 Zod schema 验证

### 依赖安全

- 锁定版本号（`package.json` 用精确版本）
- 定期 `npm audit` 检查漏洞
- 避免不必要的运行时依赖

---

## 简洁规范

### 组件设计

- 一个组件只做一件事
- Props 接口明确，不传递多余数据
- 避免嵌套过深（最多3层）

### 样式简洁

- 优先用 CSS 变量（Token），不硬编码
- 不重复定义相同样式
- 复杂动画谨慎使用

### 代码简洁

- 函数不超过50行
- 命名清晰，不缩写（`getPostById` 而非 `getP`）
- 注释解释"为什么"，而非"做什么"

---

## 可迭代规范

### 组件可扩展

- 组件接口预留扩展空间（如 `className` prop）
- 不依赖具体实现，依赖抽象（接口）

### 配置可调整

- 颜色、间距用 Token，集中定义
- 功能开关用配置项，不硬编码

### 文档同步

- 修改代码后同步更新 AGENTS.md
- 重大变更记录到 CHANGELOG.md

---