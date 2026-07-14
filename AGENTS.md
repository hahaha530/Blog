# AGENTS.md

个人博客项目。Astro 6.3 + 原生CSS + Content Collections。

## 目录结构

详见 [docs/architecture.md](docs/architecture.md)

## 开发习惯

详见 [docs/standards.md](docs/standards.md)

## 已知坑

详见 [docs/errors.md](docs/errors.md)

## 常用命令

详见 [docs/guide-coding.md](docs/guide-coding.md)

## 文档索引

| 文档 | 内容 |
|------|------|
| docs/planning.md | 需求、下一步功能、实现规划 |
| docs/tech-decision.md | 技术选型对比、可逆性分析 |
| docs/art-direction.md | 美术风格、参考案例 |
| docs/architecture.md | 文件结构、业务链路、关键入口 |
| docs/standards.md | 编码规范、安全、简洁 |
| docs/errors.md | 已知坑、边界问题、错误记录 |
| docs/design-system.md | Token、组件清单 |
| docs/guide-coding.md | 编码指南（技术栈、接口、模块划分） |
| docs/guide-deploy.md | 部署指南（构建、平台、回滚） |
| docs/guide-testing.md | 测试指南（范围、命令、标准） |
| design/白板.json | 设计Token |
| trace.md | Agent操作记录 |
| CHANGELOG.md | 版本变更 |
| components/AudioPlayer.astro | 浮动音乐播放器 |

## 技术栈

- Astro 6.3.5
- 原生 CSS（设计系统 Token）
- Content Collections（Schema 验证）
- Pagefind（搜索）
- 原生 Audio API（音乐播放器）