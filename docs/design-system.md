# 设计系统文档

## 1. 设计Token

### 颜色系统

| Token | 值 | 用途 | CSS变量 |
|-------|-----|------|---------|
| Background | #fafafa | 页面背景 | --color-bg |
| Text | #333 | 主文字 | --color-text |
| Text Light | #666 | 次要文字、描述 | --color-text-light |
| Primary | #2563eb | 链接、主按钮、hover | --color-primary |
| Border | #e5e5e5 | 分隔线、边框 | --color-border |
| Code BG | #f4f4f4 | 代码块背景 | --color-code-bg |
| White | #fff | 卡片背景、header背景 | - |
| Code Dark | #1e1e1e | 深色代码块背景 | - |
| Code Text | #d4d4d4 | 深色代码块文字 | - |

**色彩原则**:
- 简洁克制，仅用一套灰阶 + 一个主色
- 主色选用蓝色（#2563eb），代表知识、专业
- 背景微灰而非纯白，减少视觉疲劳

### 间距系统

| Token | 值 | 用途 |
|-------|-----|------|
| Space-xs | 0.2rem (3px) | 极小间距（标签内padding） |
| Space-sm | 0.5rem (8px) | 小间距 |
| Space-md | 1rem (16px) | 标准间距（卡片内padding） |
| Space-lg | 1.5rem (24px) | 大间距（文章卡片padding） |
| Space-xl | 2rem (32px) | 区块间距（header padding） |
| Space-2xl | 3rem (48px) | 大区块间距（hero section） |

### 字体系统

| Token | 值 | 用途 |
|-------|-----|------|
| Font Sans | Noto Sans SC | 正文、导航、标签 |
| Font Serif | Noto Serif SC | 标题、强调 |
| Font Mono | SF Mono, Menlo, Monaco | 代码 |
| Text XS | 0.75rem (12px) | 标签文字 |
| Text SM | 0.875rem (14px) | 日期、meta信息 |
| Text Base | 1rem (16px) | 正文 |
| Text LG | 1.1rem (17px) | hero描述 |
| Text XL | 1.35rem (21px) | 卡片标题 |
| Text 2XL | 1.5rem (24px) | 页面标题 |
| Text 3XL | 2rem (32px) | 文章标题、hero标题 |
| Text 4XL | 2.5rem (40px) | hero大标题 |

**字体原则**:
- 使用思源字体（Noto），开源且中文支持好
- 正文用无衬线（清晰易读），标题用衬线（典雅）
- 行高1.7，段落间距适中

## 2. 组件清单

### 高优先级（已实现）

| 组件 | 文件 | 用途 | 复杂度 |
|------|------|------|--------|
| BaseLayout | layouts/BaseLayout.astro | 页面框架 | 低 |
| PostCard | pages/index.astro (内嵌) | 文章卡片 | 低 |
| PostHeader | pages/posts/[slug].astro (内嵌) | 文章标题区 | 低 |
| NavHeader | layouts/BaseLayout.astro (内嵌) | 导航栏 | 低 |
| AudioPlayer | components/AudioPlayer.astro | 浮动音乐播放器 | 中 |

### 中优先级（可扩展）

| 组件 | 用途 | 复杂度 | 依赖 |
|------|------|--------|------|
| PostList | 文章列表容器 | 低 | PostCard |
| FooterLinks | footer链接区 | 低 | 无 |

### 低优先级（体验优化）

| 组件 | 用途 | 复杂度 |
|------|------|--------|
| ReadingProgress | 阅读进度条 | 中 |
| TOC | 目录导航 | 中 |
| ShareButtons | 分享按钮 | 低 |

### 高优先级（已完成）

| 组件 | 文件 | 用途 | 复杂度 |
|------|------|------|--------|
| AudioPlayer | components/AudioPlayer.astro | 浮动音乐播放器 | 中 |

## 3. 组件接口定义

### BaseLayout

```typescript
interface BaseLayoutProps {
  title: string;
  description?: string;  // 默认: '我的博客'
}
```

### PostCard（内嵌样式，可提取为组件）

```typescript
interface PostCardProps {
  title: string;
  description: string;
  pubDate: Date;
  slug: string;
}
```

### AudioPlayer

```typescript
interface AudioTrack {
  title: string;      // 歌曲名
  artist?: string;   // 艺术家
  url: string;       // 音频文件URL
  cover?: string;    // 封面图URL
}

interface AudioPlayerProps {
  tracks: AudioTrack[];     // 播放列表
  autoplay?: boolean;      // 自动播放（默认: false）
  floatPosition?: 'bottom-right' | 'bottom-left';  // 浮动位置（默认: 'bottom-right'）
}
```

**位置**: 页面右下角浮动播放器

**交互**:
- 播放/暂停切换
- 上一首/下一首
- 进度条拖动
- 音量控制
- 播放列表展开/收起
- 悬停显示播放器，隐藏时仅显示迷你控制条

---

## 4. 布局规范

### 断点

| 名称 | 宽度 | 用途 |
|------|------|------|
| Default | < 640px | 手机（默认样式） |
| SM | 640px | 手机横屏/小平板 |
| MD | 768px | 平板 |
| LG | 1024px | 桌面 |

### 容器

- **主内容区**: max-width 800px
- **内边距**: px 1.5rem (移动端) / 2rem (桌面)
- **居中**: mx-auto

### 卡片样式

- 背景: #fff
- 边框: 1px solid #e5e5e5
- 圆角: 12px
- 内边距: 1.5rem
- Hover效果: box-shadow + translateY(-2px)

## 5. 设计原则

1. **克制**: 少即是多，颜色、字体、组件都保持最小集合
2. **一致性**: 所有间距、圆角、阴影使用Token
3. **中文优先**: 字体选择、行高、字号都针对中文优化
4. **可读性**: 正文字号16px，行高1.7，段落间距适中
5. **响应式**: 移动端优先，无复杂布局

## 6. 交互规范

### Hover效果

| 元素 | 效果 | 时长 |
|------|------|------|
| 卡片 | box-shadow + translateY(-2px) | 0.2s |
| 链接 | 颜色变primary + underline | 0.2s |
| 标签 | 颜色变primary | 0.2s |
| 按钮 | 颜色变primary | 0.2s |

### 状态

- 暂无loading/error状态（静态站点）
- 代码块无复制按钮（可扩展）

## 检查清单

- [x] Token完整（颜色、间距、字体）
- [x] 组件清单覆盖已实现功能
- [x] 高优先级组件接口定义
- [x] 布局规范明确

## 确认

用户确认: [ ] 感觉对了  [ ] 需调整