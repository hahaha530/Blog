# Errors

已知坑、边界问题、上线风险、错误记录。

---

## 已知坑

### Astro 6 API 变化

| 旧版 API | 新版 API | 影响 |
|---------|---------|------|
| `post.slug` | `post.id` | 获取文章标识符 |
| `post.render()` | `render(post)` | 渲染文章内容 |
| `config.ts` | `content.config.ts` | 配置文件名 |
| 自动扫描 | `loader: glob()` | 必须显式定义 loader |

### 动态路由

- `[slug].astro` 必须通过 `getStaticPaths()` 返回所有路径
- 返回格式：`{ params: { slug: post.id }, props: { post } }`

### Pagefind 配置

- 不要用 `@astrojs/pagefind`（包不存在）
- 用 `pagefind` 包 + `npx pagefind --site dist`
- `window is not defined`：Pagefind UI 只能在客户端运行
- Vite 构建时需要 external 配置，否则会尝试解析 `/pagefind/pagefind-ui.js`：
  ```js
  vite: {
    build: {
      rollupOptions: {
        external: ['/pagefind/pagefind-ui.js'],
      },
    },
  },
  ```
- 开发模式下 Pagefind 不可用，必须构建后使用 `npm run preview`

---

## 边界问题

| 边界情况 | 当前处理 | 建议 |
|---------|---------|------|
| 文章数量为0 | 首页显示空列表 | 添加"暂无文章"提示 |
| 标签数量为0 | 标签页显示空列表 | 添加"暂无标签"提示 |
| 搜索无结果 | Pagefind 显示空结果 | 可添加友好提示 |
| 文章无 tags 字段 | Schema 验证失败 | frontmatter 必填 tags |
| 文件名含中文 | URL 编码 | 建议用英文文件名 |

---

## 上线风险

| 风险 | 影响 | 应对 |
|------|------|------|
| 构建失败 | 无法部署 | 本地先 `npm run build` 验证 |
| Pagefind 索引未生成 | 搜索失效 | 确认构建脚本包含 `pagefind --site dist` |
| 图片路径错误 | 图片无法显示 | 检查 `public/images/` 引用路径 |
| CSS Token 未定义 | 样式失效 | 确认 BaseLayout.astro 的 `:root` 定义完整 |
| 字体加载失败 | 回退到系统字体 | Google Fonts CDN 通常稳定 |

---