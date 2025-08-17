# Virtual List Demo

## 项目简介

本项目是一个 Vue 3 虚拟列表（Virtual List）演示 Demo，主要用于面试或学习用途。 功能特点：

- 支持海量数据（1 万条用户信息）流畅滚动
- 虚拟列表组件只渲染视口和缓冲区内的 DOM 元素，保证性能
- 支持搜索功能，输入关键字时实时过滤用户列表
- 支持两种用户头像方案：
  - **方法 A**：占位图片头像
  - **方法 B**：圆形编号占位（面试演示推荐）

---

## 用户数据格式

每条用户信息结构如下：

```js
{
  id: number,       // 用户唯一编号
  text: string,     // 用户名称
  avatar: string    // 头像 URL（方法 B 可为空）
}
```

---

## 项目结构（简要）

```
virtual-list-demo/
│
├─ public/                 # 静态资源（如占位头像）
│
├─ src/
│  ├─ components/
│  │  ├─ VirtualList.vue   # 虚拟列表组件
│  │  └─ ...
│  ├─ utils/
│  │  └─ generateUsers.js  # 用户数据生成函数
│  ├─ App.vue
│  └─ main.js
│
├─ package.json
└─ vite.config.js
```

---

## 项目启动指南

### 1. 安装依赖

确保你已安装 Node.js（推荐 20.x 或 22.x 版本）和 npm/yarn，然后在项目根目录执行：

```bash
npm install
# 或者
yarn install
```

### 2. 本地运行

```bash
npm run dev
# 或者
yarn dev
```

- 启动后在浏览器访问默认地址（通常是 `http://localhost:5173`）
- 页面可展示 1 万条用户信息，并支持搜索过滤

### 3. 构建生产环境

```bash
npm run build
# 或者
yarn build
```

构建后，生成的文件位于 `dist/` 目录，可部署到任意静态服务器。

---

## 使用说明

- 搜索框支持输入用户名关键字，搜索结果会实时更新虚拟列表
- 列表滚动流畅，DOM 节点数量始终保持在最低限度

---

## 开发建议

- `VirtualList.vue` 是核心组件，可复用到其他项目
- `generateUsers.js` 可根据需求调整生成数据量
- 可展示性能优化、虚拟列表原理和搜索防抖处理

