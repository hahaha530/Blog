# Giscus 评论系统调研报告

## 1. Giscus 是什么

Giscus 是基于 GitHub Discussions 的评论系统，由 GitHub App 驱动。
访客需登录 GitHub 账号才能发表评论或表情反应。
评论数据存储在仓库的 Discussions 中，可被 GitHub 原生搜索和管理。

## 2. 前置要求

- GitHub 公开仓库
- 仓库必须开启 Discussions（默认关闭）
- 安装 Giscus GitHub App 并授权到目标仓库
- 访客需有 GitHub 账号才能评论

## 3. 集成方式对比

| 方式 | 说明 | 适用场景 |
|------|------|---------|
| 内联 script 标签 | 直接在组件里 `is:inline` 写 script | 无需额外依赖，最轻量 |
| 动态创建 script | JS 里 `document.createElement('script')` | 便于按页面控制、懒加载 |
| React 组件 | `@giscus/react` + `client:only="react"` | 需要 React，Astro 里略重 |
| Astro 集成 | 社区封装，自动处理配置和主题 | 减少样板，但增加依赖 |

**本项目建议：动态创建 script 方式**
- 原因：当前项目不使用 React；动态创建便于按页面启用/禁用；与现有暗色主题切换逻辑兼容。

## 4. 核心坑与注意事项

### 4.1 View Transitions 不会自动重新加载 Giscus

Astro 的软路由切换页面后，Giscus 不会自动刷新。
结果：第二页的评论区可能还显示上一页的评论。

**解决方案**：监听 `astro:page-load` 事件，在回调里清空容器并重新注入 script。

```js
function loadGiscus() {
  const container = document.querySelector('.giscus');
  if (!container) return;
  container.innerHTML = ''; // 清空旧实例
  const script = document.createElement('script');
  // ... 设置属性并 append
}
document.addEventListener('astro:page-load', loadGiscus);
loadGiscus(); // 首次加载
```

### 4.2 暗色主题同步

Giscus 运行在 iframe 里，外部 CSS 无法直接穿透。
必须在 iframe 加载后通过 `postMessage` 下发主题配置：

```js
const iframe = document.querySelector('iframe.giscus-frame');
iframe?.contentWindow.postMessage(
  { giscus: { setConfig: { theme: 'dark_dimmed' } } },
  'https://giscus.app'
);
```

**闪烁问题**：如果 script 注入后才设置 `data-theme`，用户会先看到亮色再切暗色。
**解决**：在创建 script 之前就读取当前主题并写入 `data-theme`。

### 4.3 lazy 加载导致 postMessage 失效

`data-loading="lazy"` 模式下，iframe 在滚动到视口前不存在。
此时调用 `postMessage` 会被忽略。
**解决**：主题变更时先检查 `iframe.giscus-frame` 是否存在，不存在则忽略；等滚动触发 iframe 出现时，再监听 `themechange` 重新下发。

### 4.4 pathname 映射与 slug 变更

默认 `data-mapping="pathname"` 把讨论绑定到 URL 路径。
如果以后改文章 slug，旧评论不会自动跟随。
**解决**：
- 保持 slug 不变（含日期前缀最稳）
- 或改 mapping 为 `og:title`，并在 Discussions 里手动更新标题
- 或改 `specific`，手动指定 discussion 编号

### 4.5 配置值一次性生成，不能本地自算

`repo-id` 和 `category-id` 只能在 `giscus.app` 生成，无法从 GitHub API 自算。
建议把生成后的配置写入 `.env`，不要硬编码在组件里。

## 5. 主题定制

Giscus 提供内置主题：`light`, `dark`, `dark_dimmed`, `preferred_color_scheme`, `noborder_light`, `noborder_dark`, `noborder_gray`, `transparent_dark`, `gruvbox_dark` 等。

如需完全匹配博客风格，可创建自定义 CSS：
1. 从 `giscus/giscus` 仓库复制现有主题 CSS
2. 修改变量为本站色值
3. 保存到 `public/giscus/custom.css`
4. `data-theme` 设为 `${Astro.url.origin}/giscus/custom.css`

## 6. 性能考虑

- `data-loading="lazy"` 可延迟加载，但要注意主题同步时机
- 建议只在文章页注入，避免在工具页、首页、文档页增加无效请求
- script 外链 `giscus.app/client.js` 会被缓存，重复页面共享

## 7. 多页面架构建议

```
src/
├── utils/giscus.ts          # 构建时读取 .env，返回配置
├── components/Comments.astro # 评论组件
    ├── Props: slug, title, enabled?
    ├── enabled=false 时返回空
    ├── 构建时注入 data- 属性
    └── 客户端处理加载/卸载/主题同步
src/pages/
├── posts/[slug].astro        # 传入 Comments
├── docs/[...slug].astro      # 不引入 Comments
├── tools/*.astro             # 不引入
├── games/*.astro             # 不引入
├── index.astro               # 不引入
└── ...
```

## 8. 部署检查清单

- [ ] GitHub 仓库开启 Discussions
- [ ] Giscus App 已安装并授权
- [ ] 在 giscus.app 生成配置，填入 `.env`
- [ ] 构建时 `getGiscusConfig()` 不抛错
- [ ] 文章页评论正常加载
- [ ] 暗色模式切换时评论区主题同步
- [ ] 路由切换后评论区重新加载，不残留上一页内容
- [ ] 非文章页不出现评论组件

## 9. 可逆性

- 删除 `Comments.astro` 和相关引用即可完全移除
- Discussions 保留在 GitHub 仓库，可随时迁移到其他系统
- 不引入数据库或第三方账户体系，数据所有权清晰

---

*调研来源：giscus.app 官方文档、多个 Astro 博客集成实践、Giscus GitHub README*
