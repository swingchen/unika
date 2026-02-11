# 腾讯云部署步骤（Unika 前端）

两种方式任选一种即可。

---

## 方式一：对象存储 COS 静态网站托管（推荐，成本低）

适合纯前端项目，按存储和流量计费，有免费额度。

### 1. 本地打包

```bash
cd /Users/swingchen/project/unika
npm run build
```

完成后会生成 `dist/` 目录。

### 2. 腾讯云控制台

1. 登录 [腾讯云控制台](https://console.cloud.tencent.com)
2. 进入 **对象存储 COS**（或搜索「COS」）
3. 点击 **创建存储桶**：
   - 名称：例如 `unika-web`
   - 地域：选离你用户近的（如上海、北京）
   - 访问权限：**公有读私有写**
   - 其他默认即可，创建

### 3. 开启静态网站

1. 进入刚创建的存储桶
2. 左侧 **基础配置** → **静态网站**
3. 点击 **编辑**，开启静态网站：
   - 索引文档：`index.html`
   - 错误文档：`index.html`（SPA 路由需要，刷新不 404）
4. 保存

### 4. 上传 dist 里的文件

1. 在存储桶里进入 **文件列表**
2. 点击 **上传文件**
3. 选择你本地的 **整个 `dist` 文件夹里的所有内容**（不要选 dist 文件夹本身）：
   - 把 `index.html` 放在根目录
   - 把 `assets` 文件夹整体上传
   - 若有 `favicon.svg` 等也在根目录的一起选上
4. 上传

### 5. 获取访问地址

1. 在 **基础配置** → **静态网站** 里会看到 **访问节点**，例如：
   - `https://unika-web-1234567890.cos.ap-shanghai.myqcloud.com`
2. 或：**域名与传输管理** → **默认 CDN 加速域名**（若开启了 CDN）
3. 把这个链接发给别人即可访问

### 可选：绑定自己的域名

在 **域名与传输管理** 里添加自定义域名，按提示在域名服务商处解析 CNAME 即可。

---

## 方式二：轻量应用服务器 / 云服务器（一台机子跑 Nginx）

适合想完全自己掌控、或以后要跑后端的情况。

### 1. 本地打包

```bash
cd /Users/swingchen/project/unika
npm run build
```

### 2. 买一台服务器

1. 腾讯云控制台 → **轻量应用服务器**（或「云服务器 CVM」）
2. 选地域、镜像选 **Ubuntu 22.04**（或 CentOS），配置 1 核 1G 即可
3. 购买并设置 root 密码，拿到 **公网 IP**

### 3. 服务器上安装 Nginx

用 SSH 连上服务器（或腾讯云网页终端），执行：

```bash
sudo apt update
sudo apt install -y nginx
```

### 4. 上传 dist 到服务器

在**你本地电脑**执行（把 `你的公网IP` 换成实际 IP）：

```bash
cd /Users/swingchen/project/unika
scp -r dist/* root@你的公网IP:/var/www/html/
```

输入 root 密码后等待上传完成。

### 5. 配置 Nginx 支持 SPA 路由

SSH 到服务器，编辑 Nginx 配置：

```bash
sudo nano /var/www/html/index.html
# 不用改 index.html，改的是 nginx 配置：

sudo nano /etc/nginx/sites-available/default
```

在 `server` 块里找到 `location /`，改成类似下面（保留 root 和 index，增加 try_files）：

```nginx
server {
    root /var/www/html;
    index index.html;
    server_name _;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

保存后重载 Nginx：

```bash
sudo nginx -t
sudo systemctl reload nginx
```

### 6. 访问网站

浏览器打开：`http://你的公网IP`  
若已备案并绑了域名，可用：`https://你的域名`

### 可选：HTTPS

- 轻量应用服务器：控制台里可一键申请免费 SSL 证书并开启 HTTPS
- 或使用 Let's Encrypt：`sudo apt install certbot python3-certbot-nginx && sudo certbot --nginx`

---

## 部署后检查

- 首页能打开
- 点各个菜单/路由正常，**刷新页面不 404**
- 图片、样式、字体正常

若用 COS 方式，务必把 **错误文档** 设为 `index.html`，否则刷新会 404。

---

## 小结

| 方式     | 优点           | 适合           |
|----------|----------------|----------------|
| COS 静态 | 便宜、不用管服务器 | 只做前端展示   |
| 轻量/CVM | 可跑后端、完全可控 | 以后要加接口、后台 |

有腾讯云账号的话，优先用 **方式一（COS 静态网站）** 最快。
