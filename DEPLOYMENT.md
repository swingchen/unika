# Unika Health - 部署指南

本文档提供完整的部署说明,包括本地开发、生产部署和运维维护。

---

## 📋 部署前检查清单

- [ ] 所有依赖已安装 (`npm install`)
- [ ] 构建测试通过 (`npm run build`)
- [ ] 单元测试通过 (`npm test`)
- [ ] 环境变量已配置 (`.env.local`)
- [ ] Logo 和图片资源已准备
- [ ] API 端点已配置 (如果使用真实 API)

---

## 🏃 快速开始

### 本地开发

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 访问 http://localhost:3000
```

### 生产构建

```bash
# 1. 构建
npm run build

# 2. 预览 (可选)
npm run preview

# 3. 部署 dist/ 目录
```

---

## 🐳 Docker 部署 (推荐)

### 使用 Docker Compose (最简单)

```bash
# 1. 构建并启动
docker-compose up -d

# 2. 查看日志
docker-compose logs -f

# 3. 停止
docker-compose down
```

访问: [http://localhost:8080](http://localhost:8080)

### 手动 Docker 部署

```bash
# 1. 构建镜像
docker build -t unika-health:1.0.0 .

# 2. 运行容器
docker run -d \
  --name unika-health \
  -p 8080:80 \
  --restart unless-stopped \
  unika-health:1.0.0

# 3. 查看日志
docker logs -f unika-health

# 4. 停止容器
docker stop unika-health

# 5. 删除容器
docker rm unika-health
```

### Docker 健康检查

```bash
# 检查容器健康状态
docker inspect --format='{{.State.Health.Status}}' unika-health
```

### Docker 镜像优化

当前 Dockerfile 使用多阶段构建:
- **Stage 1**: 构建 Vue 应用 (Node.js 20)
- **Stage 2**: Nginx 静态服务 (Alpine Linux)

最终镜像大小: ~25MB

---

## ☁️ Vercel 部署

### 方式 1: Vercel CLI

```bash
# 1. 安装 CLI
npm install -g vercel

# 2. 登录
vercel login

# 3. 部署
vercel

# 4. 生产部署
vercel --prod
```

### 方式 2: GitHub 集成

1. 将代码推送到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 连接 GitHub 仓库
4. Vercel 自动检测 `vercel.json` 配置
5. 每次 push 自动部署

### 环境变量配置

在 Vercel Dashboard 中配置:

```
VITE_CONTACT_API=https://api.unika.health/contact
VITE_SITE_URL=https://unika.health
VITE_GA_ID=UA-XXXXXXXXX-X
```

---

## 🌐 Netlify 部署

### 方式 1: Netlify CLI

```bash
# 1. 安装 CLI
npm install -g netlify-cli

# 2. 登录
netlify login

# 3. 初始化
netlify init

# 4. 部署
netlify deploy --prod
```

### 方式 2: GitHub 集成

1. 将代码推送到 GitHub
2. 访问 [netlify.com](https://netlify.com)
3. 连接 GitHub 仓库
4. Netlify 自动检测 `netlify.toml` 配置
5. 每次 push 自动部署

### 环境变量配置

在 Netlify Dashboard 中配置:

```
VITE_CONTACT_API=https://api.unika.health/contact
VITE_SITE_URL=https://unika.health
```

---

## 🖥️ 传统服务器部署 (Nginx)

### 前置要求

- Nginx 已安装
- Node.js 20+ (用于构建)

### 部署步骤

```bash
# 1. 在本地或 CI/CD 构建
npm install
npm run build

# 2. 上传 dist/ 到服务器
scp -r dist/* user@server:/var/www/unika-health/

# 3. 复制 Nginx 配置
scp nginx.conf user@server:/etc/nginx/sites-available/unika-health

# 4. 在服务器上启用站点
ssh user@server
sudo ln -s /etc/nginx/sites-available/unika-health /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Nginx 配置说明

- **SPA 路由**: `try_files $uri $uri/ /index.html`
- **静态资源缓存**: 1 年 (带 immutable)
- **Gzip 压缩**: 已启用
- **安全头部**: X-Frame-Options, X-Content-Type-Options 等

---

## 🔒 HTTPS 配置

### 使用 Let's Encrypt (免费 SSL)

```bash
# 1. 安装 Certbot
sudo apt-get update
sudo apt-get install certbot python3-certbot-nginx

# 2. 获取证书
sudo certbot --nginx -d unika.health -d www.unika.health

# 3. 自动续期
sudo certbot renew --dry-run
```

### 使用 Cloudflare (推荐)

1. 将域名 DNS 指向 Cloudflare
2. 在 Cloudflare 启用 SSL/TLS (Full 模式)
3. 自动获得 HTTPS + CDN 加速

---

## 📊 监控和日志

### Docker 日志

```bash
# 查看实时日志
docker logs -f unika-health

# 查看最近 100 行
docker logs --tail 100 unika-health
```

### Nginx 日志

```bash
# 访问日志
tail -f /var/log/nginx/access.log

# 错误日志
tail -f /var/log/nginx/error.log
```

### 性能监控

推荐使用:
- **Google Analytics**: 网站流量
- **Sentry**: 错误追踪
- **Uptime Robot**: 可用性监控

---

## 🔄 CI/CD 自动部署

### GitHub Actions 示例

创建 `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 🚨 故障排查

### 问题 1: 刷新页面出现 404

**原因**: Nginx 未配置 SPA 路由  
**解决**: 确保 `try_files $uri $uri/ /index.html;` 在 Nginx 配置中

### 问题 2: 样式未加载

**原因**: 资源路径错误  
**解决**: 检查 `vite.config.js` 中的 `base` 配置

### 问题 3: API 请求失败

**原因**: 环境变量未配置或 CORS 问题  
**解决**: 
- 检查 `.env.local` 或部署平台环境变量
- 配置后端 API CORS

### 问题 4: Docker 容器无法启动

**原因**: 端口冲突或构建失败  
**解决**:
```bash
# 查看详细日志
docker logs unika-health

# 检查端口占用
lsof -i :8080

# 重新构建
docker-compose build --no-cache
```

---

## 📈 性能优化建议

### 1. 图片优化
- 使用 WebP 格式
- 压缩图片 (TinyPNG, ImageOptim)
- 使用 CDN

### 2. 代码分割
- 路由懒加载 (已配置)
- 组件动态导入

### 3. 缓存策略
- 静态资源: 1 年
- HTML: no-cache
- API 响应: 根据业务需求

### 4. CDN 加速
- Cloudflare
- AWS CloudFront
- Vercel Edge Network

---

## 🔐 安全最佳实践

1. **HTTPS Only**: 强制使用 HTTPS
2. **安全头部**: 已配置 (X-Frame-Options, CSP 等)
3. **环境变量**: 不提交 .env 到 Git
4. **依赖更新**: 定期运行 `npm audit`
5. **访问控制**: 限制管理后台访问
6. **备份**: 定期备份数据和配置

---

## 📞 技术支持

如遇部署问题,请联系:

- **邮箱**: dev@unika.health
- **文档**: [README.md](./README.md)
- **Issue**: GitHub Issues

---

**部署愉快!** 🎉
