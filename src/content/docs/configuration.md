---
title: "配置指南"
description: "了解如何配置项目的各种选项"
category: guide
order: 2
---

# 配置指南

本指南详细介绍项目的配置选项。

## 配置文件

项目的主要配置文件位于根目录：

- `astro.config.mjs` - Astro 配置
- `package.json` - 项目依赖和脚本

## 环境变量

使用 `.env` 文件配置环境变量：

```bash
# 数据库配置
DATABASE_URL=postgres://localhost:5432/myapp

# API 密钥
API_KEY=your-secret-key
```

## 更多配置选项

| 选项 | 默认值 | 描述 |
|------|--------|------|
| `site` | `undefined` | 网站基础 URL |
| `base` | `/` | 部署基础路径 |
| `output` | `static` | 输出模式 |