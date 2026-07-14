---
title: "部署指南"
description: "将项目部署到各种平台的完整指南"
category: guide
order: 3
---

# 部署指南

本指南涵盖主要的部署选项。

## 构建项目

在部署前，先构建生产版本：

```bash
npm run build
```

这将在 `dist/` 目录生成静态文件。

## 部署平台

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

### Cloudflare Pages

推送到 Git 仓库即可自动部署。

## 验证部署

部署完成后，验证以下几点：

1. 首页可访问
2. 资源加载正常
3. 性能指标达标