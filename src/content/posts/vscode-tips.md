---
title: 'VS Code 实用技巧分享'
description: '分享一些我在日常开发中常用的 VS Code 技巧和插件。'
pubDate: '2025-05-15'
tags: ['工具', 'VS Code', '效率']
---

# VS Code 实用技巧

Visual Studio Code 是我最喜欢的代码编辑器，这里分享一些实用技巧。

## 快捷键

### 基础操作
- `Ctrl + Shift + P` - 打开命令面板
- `Ctrl + P` - 快速打开文件
- `Ctrl + Shift + F` - 全局搜索
- `Ctrl + D` - 选中文本后按可以选中下一个相同的词

### 行操作
- `Alt + Up/Down` - 移动当前行
- `Ctrl + Shift + Up/Down` - 复制当前行
- `Ctrl + /` - 切换注释

## 推荐插件

1. **GitLens** - 强大的 Git 增强工具
2. **Prettier** - 代码格式化
3. **ESLint** - 代码检查
4. **Thunder Client** - API 测试（类似 Postman）
5. **Error Lens** - 实时显示错误信息

## 设置技巧

```json
{
  // 保存时自动格式化
  "editor.formatOnSave": true,
  
  // 字体连字
  "editor.fontLigatures": true,
  
  // 拖拽窗口
  "editor.dragAndDrop": true,
  
  // 空格显示
  "editor.renderWhitespace": "selection"
}
```

## 终端技巧

VS Code 内置终端也很好用：

- `Ctrl + `` ` - 切换终端
- `Ctrl + Shift + `` ` - 新建终端
- 右上角分屏按钮可以垂直/水平分屏

## 总结

熟练使用 IDE 能大大提升开发效率。建议花时间熟悉快捷键，形成肌肉记忆后会发现效率有明显提升。
