# Unika Health - Docker 部署配置
# 多阶段构建: 构建 Vue 应用 + Nginx 静态服务

# ===========================
# Stage 1: 构建阶段
# ===========================
FROM node:20-alpine AS builder

# 设置工作目录
WORKDIR /app

# 复制依赖文件
COPY package*.json ./

# 安装依赖 (使用 ci 确保一致性)
RUN npm ci

# 复制源代码
COPY . .

# 构建生产版本
RUN npm run build

# ===========================
# Stage 2: 生产运行阶段
# ===========================
FROM nginx:alpine

# 安装 curl (用于健康检查)
RUN apk add --no-cache curl

# 从构建阶段复制构建产物
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露端口
EXPOSE 80

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost/health || exit 1

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
