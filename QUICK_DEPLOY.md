# 快速部署到测试环境指南

## 🚀 推荐方案（按简单程度排序）

### 方案 1: Vercel（最简单，推荐）⭐

**优点**：
- ✅ 免费，自动 HTTPS
- ✅ 5 分钟完成部署
- ✅ 自动 CI/CD（GitHub 推送即部署）
- ✅ 全球 CDN 加速
- ✅ 适合测试环境

**步骤**：

1. **准备代码（如果还没推送到 GitHub）**
```bash
# 确保代码已提交
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **部署到 Vercel**

**方式 A: 通过网页（最简单）**
1. 访问 [vercel.com](https://vercel.com)
2. 使用 GitHub 账号登录
3. 点击 "Add New Project"
4. 选择你的 GitHub 仓库
5. Vercel 会自动检测配置（已有 `vercel.json`）
6. 点击 "Deploy"
7. 等待 2-3 分钟，获得一个 URL，例如：`https://unika-health.vercel.app`

**方式 B: 通过 CLI**
```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录
vercel login

# 3. 在项目目录执行部署
cd /Users/swingchen/project/unika
vercel

# 4. 生产环境部署
vercel --prod
```

**完成！** 你会得到一个类似 `https://unika-health-xxx.vercel.app` 的 URL，可以直接分享给别人访问。

---

### 方案 2: Netlify（同样简单）

**步骤**：

1. **通过网页部署**
   1. 访问 [netlify.com](https://netlify.com)
   2. 使用 GitHub 账号登录
   3. 点击 "Add new site" → "Import an existing project"
   4. 选择你的 GitHub 仓库
   5. Netlify 会自动检测配置（已有 `netlify.toml`）
   6. 点击 "Deploy site"
   7. 等待部署完成，获得 URL，例如：`https://unika-health.netlify.app`

2. **通过 CLI 部署**
```bash
# 1. 安装 Netlify CLI
npm install -g netlify-cli

# 2. 登录
netlify login

# 3. 初始化并部署
netlify init
netlify deploy --prod
```

---

### 方案 3: GitHub Pages（免费但需要配置）

**步骤**：

1. **安装 GitHub Pages 插件**
```bash
npm install --save-dev gh-pages
```

2. **修改 package.json**
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. **配置 vite.config.js**
```js
export default defineConfig({
  base: '/unika/', // 如果你的仓库名是 unika
  // ... 其他配置
})
```

4. **部署**
```bash
npm run deploy
```

5. **在 GitHub 仓库设置中启用 Pages**
   - Settings → Pages
   - Source: `gh-pages` branch
   - 访问：`https://yourusername.github.io/unika/`

---

### 方案 4: Railway（简单，适合需要更多控制）

**步骤**：

1. 访问 [railway.app](https://railway.app)
2. 使用 GitHub 登录
3. 点击 "New Project" → "Deploy from GitHub repo"
4. 选择仓库
5. Railway 会自动检测并部署
6. 获得 URL：`https://unika-production.up.railway.app`

---

## 📝 部署前检查

### 1. 确保构建成功
```bash
# 在本地测试构建
npm run build

# 如果构建成功，会生成 dist/ 目录
ls dist/
```

### 2. 检查环境变量（如果需要）
如果项目使用了环境变量，需要在部署平台配置：
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Environment Variables

### 3. 测试预览
```bash
# 本地预览生产构建
npm run build
npm run preview
# 访问 http://localhost:4173 检查
```

---

## 🎯 推荐流程（最快）

### 最快方式：Vercel + GitHub

1. **确保代码在 GitHub**
```bash
# 如果还没推送到 GitHub
git remote add origin https://github.com/yourusername/unika.git
git push -u origin main
```

2. **Vercel 部署**
   - 访问 vercel.com
   - 连接 GitHub 仓库
   - 点击 Deploy
   - 2-3 分钟后获得 URL

3. **分享 URL**
   - 将 Vercel 提供的 URL 分享给需要访问的人
   - 例如：`https://unika-health.vercel.app`

---

## 🔄 自动部署（推荐设置）

### Vercel 自动部署

1. 连接 GitHub 仓库后，Vercel 会自动：
   - 监听 `main` 分支的 push
   - 自动构建和部署
   - 每次 push 都会更新网站

2. **预览部署**
   - 每个 Pull Request 会自动创建预览 URL
   - 可以测试后再合并到 main

---

## 🌐 自定义域名（可选）

### Vercel 自定义域名

1. 在 Vercel Dashboard → Settings → Domains
2. 添加你的域名（例如：`test.unika.health`）
3. 按照提示配置 DNS
4. 等待 SSL 证书自动配置（通常几分钟）

---

## 📊 部署后检查

### 检查清单

- [ ] 网站可以正常访问
- [ ] 所有页面路由正常（刷新不 404）
- [ ] 图片和资源正常加载
- [ ] 样式正常显示
- [ ] 移动端响应式正常
- [ ] 按钮和链接正常工作

---

## 🐛 常见问题

### 问题 1: 部署后页面空白

**解决**：
- 检查浏览器控制台错误
- 确认 `base` 路径配置正确
- 检查资源路径是否正确

### 问题 2: 路由刷新 404

**解决**：
- Vercel/Netlify 已自动配置 SPA 路由
- 如果使用其他平台，需要配置重定向规则

### 问题 3: 样式丢失

**解决**：
- 检查 Tailwind CSS 构建是否正常
- 确认 `dist/assets/` 目录有 CSS 文件

---

## 🎉 完成！

部署完成后，你会获得一个公开 URL，可以直接分享给团队成员或客户访问。

**推荐使用 Vercel**，因为：
- ✅ 最简单快速
- ✅ 免费且稳定
- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ 自动 CI/CD

---

**需要帮助？** 查看完整文档：[DEPLOYMENT.md](./DEPLOYMENT.md)
