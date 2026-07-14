---
title: "API 参考"
description: "完整的 API 端点和参数文档"
category: api
order: 1
---

# API 参考

本文档描述所有可用的 API 端点。

## 认证

所有 API 请求需要包含 API 密钥：

```bash
curl -H "Authorization: Bearer YOUR_API_KEY" https://api.example.com/v1/...
```

## 端点

### GET /users

获取用户列表。

**参数：**

| 参数 | 类型 | 描述 |
|------|------|------|
| `page` | number | 页码 |
| `limit` | number | 每页数量 |

**响应：**

```json
{
  "data": [
    { "id": 1, "name": "张三" }
  ],
  "pagination": {
    "page": 1,
    "total": 100
  }
}
```

### POST /users

创建新用户。

**请求体：**

```json
{
  "name": "李四",
  "email": "li@example.com"
}
```

## 错误码

| 码 | 描述 |
|----|------|
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 404 | 资源不存在 |