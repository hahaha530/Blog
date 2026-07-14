---
title: 'TypeScript 学习笔记'
description: 'TypeScript 是 JavaScript 的超集，这篇文章记录了我的学习心得。'
pubDate: '2025-05-18'
tags: ['TypeScript', '前端', '编程']
---

# TypeScript 学习笔记

TypeScript 是 JavaScript 的超集，添加了类型系统和其他特性。本文记录我的学习心得。

## 基础类型

TypeScript 提供了一些基础类型：

```typescript
// 基础类型
let name: string = '张三';
let age: number = 25;
let isStudent: boolean = true;

// 数组
let numbers: number[] = [1, 2, 3];
let names: Array<string> = ['Alice', 'Bob'];

// 元组
let tuple: [string, number] = ['hello', 10];
```

## 接口 vs 类型

```typescript
// 接口
interface User {
  name: string;
  age: number;
}

// 类型别名
type Point = {
  x: number;
  y: number;
};
```

接口和类型别名在使用上非常相似，主要区别是：
- 接口可以被扩展和合并
- 类型别名更适合联合类型和元组

## 泛型

泛型让我们能够创建可重用的组件：

```typescript
function identity<T>(arg: T): T {
  return arg;
}

const result = identity<string>('hello');
// 或者让 TS 自动推断
const result2 = identity('hello');
```

## 总结

TypeScript 的类型系统非常强大，合理使用可以：
- 减少运行时错误
- 提高代码可维护性
- 改善 IDE 支持

建议在项目中尽早引入 TypeScript，收益会随着项目增长而增加。
