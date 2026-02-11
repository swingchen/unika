# 无需 GitHub 快速分享项目的方法

即使没有 GitHub，你也可以快速让别人访问你的项目。以下是几种最简单的方法：

---

## 🚀 方法 1: Vercel CLI（推荐，最简单）

**优点**：
- ✅ 无需 GitHub
- ✅ 5 分钟完成
- ✅ 免费，自动 HTTPS
- ✅ 全球 CDN 加速

### 步骤：

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 在项目目录登录 Vercel
cd /Users/swingchen/project/unika
vercel login

# 3. 构建项目
npm run build

# 4. 部署（选择当前目录）
vercel

# 5. 按照提示操作：
#    - Set up and deploy? Y
#    - Which scope? 选择你的账号
#    - Link to existing project? N
#    - Project name? unika-health (或直接回车)
#    - Directory? ./dist (直接回车)
#    - Override settings? N

# 6. 部署完成后，你会得到一个 URL：
#    https://unika-health-xxx.vercel.app
```

**完成！** 将这个 URL 分享给别人即可访问。

---

## 🌐 方法 2: Netlify CLI（同样简单）

**优点**：
- ✅ 无需 GitHub
- ✅ 免费，自动 HTTPS
- ✅ 简单易用

### 步骤：

```bash
# 1. 安装 Netlify CLI
npm install -g netlify-cli

# 2. 登录 Netlify
netlify login

# 3. 构建项目
npm run build

# 4. 部署
netlify deploy --prod --dir=dist

# 5. 按照提示操作，完成后会得到 URL：
#    https://xxx.netlify.app
```

---

## 🔗 方法 3: 内网穿透（临时测试，最快）

**优点**：
- ✅ 无需部署
- ✅ 1 分钟完成
- ✅ 适合临时演示

### 使用 ngrok：

```bash
# 1. 安装 ngrok
# macOS:
brew install ngrok
# 或访问 https://ngrok.com/download 下载

# 2. 启动本地开发服务器
npm run dev
# 服务器会在 http://localhost:3000 运行

# 3. 在另一个终端运行 ngrok
ngrok http 3000

# 4. 你会得到一个公网 URL，例如：
#    https://abc123.ngrok.io
#    将这个 URL 分享给别人
```

### 使用 cloudflared（Cloudflare Tunnel，免费）：

```bash
# 1. 安装 cloudflared
brew install cloudflared

# 2. 启动本地服务器
npm run dev

# 3. 在另一个终端运行
cloudflared tunnel --url http://localhost:3000

# 4. 会得到一个临时 URL
```

### 使用 localtunnel（最简单）：

```bash
# 1. 安装 localtunnel
npm install -g localtunnel

# 2. 启动本地服务器
npm run dev

# 3. 在另一个终端运行
lt --port 3000

# 4. 会得到一个 URL，例如：
#    https://xxx.loca.lt
```

---

## 📦 方法 4: 直接上传到 Vercel/Netlify 网页

### Vercel 网页部署：

1. 访问 [vercel.com](https://vercel.com)
2. 登录账号
3. 点击 "Add New Project"
4. 选择 "Import Third-Party Git Repository" 或直接拖拽文件夹
5. 或者使用 "Deploy" → "Browse" → 选择 `dist` 文件夹
6. 点击 "Deploy"
7. 获得 URL

### Netlify 网页部署：

1. 访问 [netlify.com](https://netlify.com)
2. 登录账号
3. 将 `dist` 文件夹拖拽到 Netlify 的部署区域
4. 自动部署，获得 URL

---

## 🎯 推荐流程（最快）

### 最快方式：Vercel CLI

```bash
# 1. 安装并登录
npm install -g vercel
vercel login

# 2. 构建
npm run build

# 3. 部署
vercel

# 4. 分享 URL
```

**预计时间**：5-10 分钟  
**获得**：`https://unika-health-xxx.vercel.app`

---

## ⚡ 临时演示（最快）

### 使用 ngrok（1 分钟）：

```bash
# 终端 1: 启动服务器
npm run dev

# 终端 2: 启动 ngrok
ngrok http 3000

# 分享 ngrok 提供的 URL
```

**注意**：ngrok 免费版 URL 每次重启会变化，适合临时演示。

---

## 📝 部署前检查

```bash
# 1. 确保构建成功
npm run build

# 2. 检查 dist 目录
ls dist/

# 3. 本地预览（可选）
npm run preview
```

---

## 🔄 更新部署

### Vercel：
```bash
npm run build
vercel --prod
```

### Netlify：
```bash
npm run build
netlify deploy --prod --dir=dist
```

---

## 💡 各方法对比

| 方法 | 速度 | 难度 | 稳定性 | 适用场景 |
|------|------|------|--------|----------|
| Vercel CLI | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 正式分享 |
| Netlify CLI | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 正式分享 |
| ngrok | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ | 临时演示 |
| localtunnel | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | 临时演示 |
| 网页拖拽 | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 一次性部署 |

---

## 🎉 推荐

**正式分享**：使用 **Vercel CLI**（5 分钟，稳定，免费）  
**临时演示**：使用 **ngrok**（1 分钟，快速）

---

**需要帮助？** 运行命令时遇到问题可以随时问我！
