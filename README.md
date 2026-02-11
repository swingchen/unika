# Unika Health - Remote Patient Monitoring Platform

> Modern healthcare website built with Vue 3 + Vite + TailwindCSS

[![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883?logo=vue.js)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646cff?logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Proprietary-red.svg)](LICENSE)

---

## 📋 目录

- [功能特点](#功能特点)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [项目结构](#项目结构)
- [开发指南](#开发指南)
- [测试](#测试)
- [部署](#部署)
- [环境变量](#环境变量)
- [Logo 设计](#logo-设计)
- [贡献指南](#贡献指南)

---

## ✨ 功能特点

- 🎨 **现代化设计**: 符合 2026 年设计趋势的医疗科技网站
- 📱 **移动端优先**: 完全响应式设计,支持所有设备
- 🚀 **高性能**: Vite 构建,优化的加载速度和性能
- 🎯 **SEO 优化**: 完整的 meta 标签和 Open Graph 配置
- 🔐 **安全合规**: HIPAA 合规设计,安全最佳实践
- 🧪 **测试覆盖**: Vitest 单元测试和组件测试
- 🐳 **容器化**: Docker 支持,一键部署
- 📊 **多页路由**: Vue Router history 模式,支持深层链接

---

## 🛠 技术栈

### 核心框架
- **Vue 3.5** - Progressive JavaScript Framework
- **Vite 6.0** - Next Generation Frontend Tooling
- **Vue Router 4.5** - Official Router for Vue.js
- **TailwindCSS 4.0** - Utility-First CSS Framework

### 开发工具
- **Vitest 2.1** - Unit Testing Framework
- **@vue/test-utils 2.4** - Vue Component Testing Utilities
- **ESLint** - Code Quality Tool
- **Prettier** - Code Formatter

### 部署
- **Docker** - Containerization
- **Nginx** - Web Server
- **Vercel / Netlify** - Serverless Deployment

---

## 🚀 快速开始

### 前置要求

- Node.js >= 20.x
- npm >= 10.x (或 pnpm / yarn)

### 安装依赖

```bash
npm install
```

### 开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

---

## 📁 项目结构

```
unika-health/
├── public/                 # 静态资源
│   └── favicon.svg        # 网站图标
├── src/
│   ├── assets/            # 项目资源
│   │   ├── logos/         # Logo 文件 (3个设计方向)
│   │   └── images/        # 图片资源
│   ├── components/        # Vue 组件
│   │   ├── common/        # 通用组件 (Header, Footer, CTA)
│   │   ├── home/          # 首页专用组件
│   │   └── solutions/     # Solutions 组件
│   ├── composables/       # Vue Composables
│   │   └── useSEO.js      # SEO 管理
│   ├── layouts/           # 布局组件
│   │   └── AppLayout.vue  # 主布局
│   ├── router/            # 路由配置
│   │   └── index.js       # 路由定义
│   ├── views/             # 页面组件
│   │   ├── HomePage.vue
│   │   ├── ProvidersPage.vue
│   │   ├── PatientsPage.vue
│   │   ├── SolutionsPage.vue
│   │   ├── AboutPage.vue
│   │   ├── RequestDemoPage.vue
│   │   ├── NotFoundPage.vue
│   │   └── solutions/     # Solution 子页面
│   │       ├── RPMPage.vue
│   │       ├── CCMPage.vue
│   │       ├── CGMPage.vue
│   │       ├── VBCPage.vue
│   │       └── APCMPage.vue
│   ├── tests/             # 测试文件
│   │   ├── setup.js
│   │   ├── components/
│   │   └── views/
│   ├── App.vue            # 根组件
│   ├── main.js            # 应用入口
│   └── style.css          # 全局样式
├── index.html             # HTML 模板
├── vite.config.js         # Vite 配置
├── tailwind.config.js     # TailwindCSS 配置
├── package.json           # 项目依赖
├── Dockerfile             # Docker 配置
├── docker-compose.yml     # Docker Compose
├── nginx.conf             # Nginx 配置
├── vercel.json            # Vercel 部署配置
├── netlify.toml           # Netlify 部署配置
└── README.md              # 项目文档
```

---

## 💻 开发指南

### 添加新页面

1. 在 `src/views/` 创建新组件
2. 在 `src/router/index.js` 添加路由
3. 配置路由 meta 信息 (title, description)

```javascript
{
  path: '/new-page',
  name: 'NewPage',
  component: () => import('@/views/NewPage.vue'),
  meta: {
    title: 'Page Title | Unika Health',
    description: 'Page description for SEO'
  }
}
```

### 添加新组件

1. 在 `src/components/` 创建组件
2. 遵循 Vue 3 Composition API 风格
3. 添加组件注释和 JSDoc

```vue
<!--
  组件描述
  用途说明
-->

<template>
  <!-- 组件模板 -->
</template>

<script setup>
/**
 * 组件逻辑
 */
</script>

<style scoped>
/* 组件样式 */
</style>
```

### TailwindCSS 最佳实践

- 使用语义化的工具类组合
- 避免过长的类名列表,提取到 `@layer components`
- 使用配置的主题色 (primary, secondary, neutral)
- 响应式设计使用 `sm:` / `md:` / `lg:` / `xl:` 前缀

---

## 🧪 测试

### 运行所有测试

```bash
npm test
```

### 运行测试并查看覆盖率

```bash
npm run test:coverage
```

### 测试 UI (可视化)

```bash
npm run test:ui
```

### 编写测试

- 单元测试位于 `src/tests/`
- 使用 Vitest + @vue/test-utils
- 测试覆盖关键组件和页面

示例测试:

```javascript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MyComponent from '@/components/MyComponent.vue'

describe('MyComponent', () => {
  it('renders correctly', () => {
    const wrapper = mount(MyComponent)
    expect(wrapper.text()).toContain('Expected Text')
  })
})
```

---

## 🚢 部署

### 部署方案 A: Docker + Nginx

#### 1. 构建 Docker 镜像

```bash
docker build -t unika-health:latest .
```

#### 2. 运行容器

```bash
docker run -d -p 8080:80 --name unika-health unika-health:latest
```

#### 3. 使用 Docker Compose

```bash
docker-compose up -d
```

访问: [http://localhost:8080](http://localhost:8080)

---

### 部署方案 B: Vercel

#### 1. 安装 Vercel CLI

```bash
npm install -g vercel
```

#### 2. 部署

```bash
vercel
```

或者连接 GitHub 仓库,自动部署。

---

### 部署方案 C: Netlify

#### 1. 安装 Netlify CLI

```bash
npm install -g netlify-cli
```

#### 2. 部署

```bash
netlify deploy --prod
```

或者通过 Netlify UI 连接 GitHub 仓库。

---

## 🔐 环境变量

创建 `.env.local` 文件配置环境变量:

```bash
# 联系表单 API 端点 (可选,未配置则使用 mock)
VITE_CONTACT_API=https://api.unika.health/contact

# 站点 URL
VITE_SITE_URL=https://unika.health

# Google Analytics ID (可选)
VITE_GA_ID=UA-XXXXXXXXX-X
```

**注意**: `.env.local` 不会被提交到 Git,请勿在代码中硬编码敏感信息。

---

## 🎨 Logo 设计

本项目提供了 **3 个 Logo 设计方向**:

1. **方向 1 (推荐)**: 心电波形 + U 字母 - 品牌识别度高
2. **方向 2**: 连接网络 + 盾牌 - 强调安全与连接
3. **方向 3**: 心形 + 数据流 - 温暖亲和,人性化科技

每个方向包含:
- 横版 (`logo-vX-horizontal.svg`)
- 竖版 (`logo-vX-vertical.svg`)
- 图标 (`logo-vX-icon.svg`)

详见 [LOGO_DESIGN.md](./LOGO_DESIGN.md)

---

## 📝 代码规范

### JavaScript / Vue
- 使用 ES6+ 语法
- 函数添加 JSDoc 注释
- 遵循 Google JavaScript Style Guide
- 最大行长度: 120 字符

### CSS / TailwindCSS
- 优先使用 TailwindCSS 工具类
- 自定义样式使用 `@layer components`
- 避免内联样式

### Git Commit
- 使用语义化提交信息
- 格式: `type(scope): message`
- 类型: feat, fix, docs, style, refactor, test, chore

---

## 🤝 贡献指南

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'feat: Add AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

---

## 📄 许可证

Proprietary - © 2026 Unika Health. All rights reserved.

---

## 📞 联系我们

- **网站**: [https://unika.health](https://unika.health)
- **邮箱**: info@unika.health
- **电话**: +1 (800) UNIKA-HP

---

## 🙏 致谢

- Vue.js Team
- Vite Team
- TailwindCSS Team
- Open Source Community

---

**Built with ❤️ by Unika Health Team**
