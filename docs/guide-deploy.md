# Guide: Deploy

部署指南。Agent 专注读此文档完成部署任务。

---

## 构建步骤

```bash
# 1. 进入项目目录
cd /home/hermes/workspace/git实验

# 2. 安装依赖（如未安装）
npm install

# 3. 构建静态网站
npm run build
```

构建输出目录：`dist/`

---

## 构建脚本说明

`package.json`:
```json
{
  "scripts": {
    "build": "astro build && npx pagefind --site dist"
  }
}
```

- `astro build`: 生成静态页面
- `npx pagefind --site dist`: 生成搜索索引

**注意**: 搜索功能依赖 Pagefind 索引，必须执行完整 build 脚本。

---

## 部署平台

### 推荐方案

| 平台 | 特点 | 部署方式 |
|------|------|---------|
| Vercel | 自动部署、国内访问快 | Git 推送自动部署 |
| Netlify | 功能丰富、表单处理 | Git 推送自动部署 |
| GitHub Pages | 免费、与 GitHub 集成 | GitHub Actions |
| Cloudflare Pages | 全球 CDN、边缘函数 | Git 推送自动部署 |

### 部署配置

**Vercel/Netlify/Cloudflare Pages**:
- 构建命令：`npm run build`
- 输出目录：`dist`
- 无需额外配置

**GitHub Pages**:
- 使用 GitHub Actions 工作流
- 参考：`.github/workflows/deploy.yml`

---

## 回滚方案

| 情况 | 回滚方式 |
|------|---------|
| 构建失败 | 修复代码后重新构建 |
| 部署后发现问题 | 回退到上一个 Git commit，重新部署 |
| 严重问题 | 紧急切换 DNS 到备用域名（如有） |

---

## 部署检查清单

- [ ] 本地 `npm run build` 成功
- [ ] `dist/` 目录包含所有页面
- [ ] `dist/pagefind/` 存在（搜索功能）
- [ ] 无控制台错误
- [ ] 关键页面可访问（首页、文章、搜索）

---