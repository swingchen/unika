# Unika Health - 快速启动指南 ⚡

5 分钟快速启动您的 Unika Health 网站!

---

## 🎯 第一步:安装依赖

```bash
npm install
```

等待依赖安装完成 (约 1-2 分钟)

---

## 🚀 第二步:启动开发服务器

```bash
npm run dev
```

看到以下输出表示成功:

```
  VITE v6.0.5  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

---

## 🌐 第三步:在浏览器中访问

打开浏览器,访问:

**http://localhost:3000**

您应该看到 Unika Health 首页!

---

## ✅ 验证清单

访问以下页面,确保一切正常:

- [ ] 首页: http://localhost:3000/
- [ ] Providers: http://localhost:3000/providers
- [ ] Patients: http://localhost:3000/patients
- [ ] Solutions: http://localhost:3000/solutions
- [ ] About: http://localhost:3000/about
- [ ] Request Demo: http://localhost:3000/request-demo

---

## 🧪 测试表单功能

1. 访问 http://localhost:3000/request-demo
2. 填写表单:
   - Name: Test User
   - Email: test@example.com
   - Organization: Test Org
3. 点击 "Request Demo"
4. 应该看到成功提示 (Mock 模式)

---

## 📱 测试移动端

1. 在浏览器中按 `F12` 打开开发者工具
2. 点击 "Toggle device toolbar" (或按 `Ctrl+Shift+M`)
3. 选择 "iPhone 14 Pro" 或其他设备
4. 测试导航菜单和响应式布局

---

## 🎨 查看 Logo 设计

Logo 文件位于:

```
src/assets/logos/
├── logo-v1-horizontal.svg  (推荐)
├── logo-v1-vertical.svg
├── logo-v1-icon.svg
├── logo-v2-horizontal.svg
├── logo-v2-vertical.svg
├── logo-v2-icon.svg
├── logo-v3-horizontal.svg
├── logo-v3-vertical.svg
└── logo-v3-icon.svg
```

在浏览器中直接打开查看,或者在代码编辑器中预览。

---

## 🔧 常见问题

### 问题 1: 端口 3000 已被占用

**解决方案**:

```bash
# 修改 vite.config.js 中的端口
server: {
  port: 3001  // 改为其他端口
}
```

### 问题 2: 依赖安装失败

**解决方案**:

```bash
# 清除缓存并重新安装
rm -rf node_modules package-lock.json
npm install
```

### 问题 3: 页面空白

**解决方案**:

1. 检查浏览器控制台是否有错误
2. 确保所有依赖已安装: `npm install`
3. 重启开发服务器: `npm run dev`

---

## 📦 构建生产版本

准备部署?运行构建命令:

```bash
npm run build
```

构建产物位于 `dist/` 目录,可以直接部署到:
- Nginx
- Vercel
- Netlify
- Docker

详细部署说明请参考: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 🐳 使用 Docker (可选)

如果您安装了 Docker:

```bash
# 一键启动
docker-compose up -d

# 访问
http://localhost:8080
```

---

## 📚 下一步

- 阅读完整文档: [README.md](./README.md)
- 查看 Logo 设计: [LOGO_DESIGN.md](./LOGO_DESIGN.md)
- 部署到生产: [DEPLOYMENT.md](./DEPLOYMENT.md)
- 项目交付文档: [PROJECT_DELIVERY.md](./PROJECT_DELIVERY.md)

---

## 🎉 完成!

恭喜!您已成功启动 Unika Health 网站。

现在可以:
- 浏览所有页面
- 测试表单功能
- 查看响应式设计
- 准备部署到生产环境

**祝您使用愉快!** 🚀

---

**需要帮助?**

- 📖 查看文档: README.md
- 💬 技术支持: dev@unika.health
