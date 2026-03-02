# ZenithMall Web

一个基于 Vue 3 + TypeScript + Vite 构建的现代化电商前端项目，提供完整的用户认证、商品浏览和购物车功能。

## 📋 项目介绍

ZenithMall Web 是一个响应式电商前端应用，采用现代化的技术栈和架构设计，为用户提供流畅的购物体验。项目包含用户认证、商品管理、购物车等核心功能，并支持与后端 API 的无缝集成。

## 🛠️ 技术栈

- **前端框架**: Vue 3
- **开发语言**: TypeScript
- **构建工具**: Vite
- **状态管理**: Pinia
- **路由管理**: Vue Router
- **HTTP 客户端**: Axios
- **样式方案**: CSS Variables

## ✨ 功能特性

- **用户认证系统**
  - 用户注册（支持手机号验证）
  - 用户登录（JWT 令牌认证）
  - 退出登录
  - 登录状态管理

- **商品管理**
  - 商品列表展示
  - 商品分类浏览
  - 商品详情查看

- **购物车功能**
  - 添加商品到购物车
  - 修改购物车商品数量
  - 删除购物车商品
  - 购物车状态持久化

- **订单管理**
  - 订单确认
  - 订单列表查看

- **个人中心**
  - 用户信息展示
  - 个人订单管理

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 7.0.0 或 yarn >= 1.22.0

### 安装依赖

```bash
# 使用 npm
npm install

# 或使用 yarn
yarn install
```

### 开发服务器

```bash
# 使用 npm
npm run dev

# 或使用 yarn
yarn dev
```

开发服务器将在 `http://localhost:5173` 启动。

### 构建生产版本

```bash
# 使用 npm
npm run build

# 或使用 yarn
yarn build
```

构建产物将生成在 `dist` 目录中。

## 📁 项目结构

```
zenithmall-web/
├── public/           # 静态资源
├── src/
│   ├── api/          # API 配置和请求
│   ├── components/   # 通用组件
│   ├── layouts/      # 布局组件
│   ├── stores/       # Pinia 状态管理
│   ├── types/        # TypeScript 类型定义
│   ├── views/        # 页面组件
│   ├── router/       # 路由配置
│   ├── assets/       # 静态资源
│   ├── App.vue       # 根组件
│   └── main.ts       # 入口文件
├── .gitignore        # Git 忽略文件
├── index.html        # HTML 模板
├── package.json      # 项目配置
├── tsconfig.json     # TypeScript 配置
├── vite.config.ts    # Vite 配置
└── README.md         # 项目说明
```

## 🔧 API 配置

项目使用 Axios 进行 API 请求，配置如下：

- **API 基础路径**: `/api`
- **后端地址**: `http://localhost:8080`
- **认证方式**: JWT Bearer Token

主要 API 端点：

| 接口 | 方法 | 路径 | 描述 |
|------|------|------|------|
| 登录 | POST | `/member/v1/users/login` | 用户登录 |
| 注册 | POST | `/member/v1/users/register` | 用户注册 |
| 获取用户信息 | GET | `/member/v1/users/info` | 获取当前用户信息 |

## 📖 开发指南

### 添加新页面

1. 在 `src/views/` 目录下创建新的 Vue 组件
2. 在 `src/router/index.ts` 中添加路由配置
3. 在 `src/layouts/Layout.vue` 中添加导航链接（如果需要）

### 添加新的状态管理

1. 在 `src/stores/` 目录下创建新的 store 文件
2. 使用 Pinia 的 `defineStore` 定义状态和操作
3. 在组件中使用 `useStore` 钩子访问 store

### API 调用

1. 使用 `src/api/axios.ts` 中配置的 `api` 实例
2. 为 API 响应定义类型（在 `src/types/api.ts` 中）
3. 使用 TypeScript 泛型确保类型安全

## 📦 部署说明

### 开发环境

1. 启动后端服务器（默认端口 8080）
2. 启动前端开发服务器
3. 访问 `http://localhost:5173`

### 生产环境

1. 构建生产版本
2. 将 `dist` 目录部署到静态文件服务器
3. 确保后端 API 地址配置正确

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来帮助改进这个项目！

## 📄 许可证

[MIT License](LICENSE)

## 📞 联系方式

如果您有任何问题或建议，请随时联系我们。

---

**ZenithMall Web** - 为现代电商体验而设计 ✨
