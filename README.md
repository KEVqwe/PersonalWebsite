# KEV欧阳 / 个人作品集

Neo-Brutalist 风格的个人作品集网站，纯静态站点。

## 内容分类

- **独立游戏** — Among Insanities / Dream Playground / Laughter Lost / Swim Till The Blue
- **美术作品** — 角色 / 场景 / 模拟
- **音乐作品** — 4 个原创 MV
- **游戏成就** — 英雄联盟 / 守望先锋

## 项目结构

```
.
├── index.html              # 首页
├── detail.html             # 作品详情页（通过 ?cat=&id= 参数路由）
├── styles.css              # 全部样式
├── app.js                  # 渲染逻辑、灯箱、联系方式弹窗
├── data.js                 # 所有作品数据与个人信息
├── 头像.png / 头像.webp
├── 独立游戏/ 美术/ 音乐/ 游戏成就/   # 原始素材（图片 + 视频）
├── thumbs/                 # 自动生成的 WebP 缩略图（首页+图集用）
├── videos_web/             # 自动生成的压缩 MP4（详情页播放用）
├── scripts/
│   ├── build-thumbs.js     # 生成图片缩略图
│   └── build-videos.js     # 压缩视频（需要 ffmpeg）
└── vercel.json             # 部署配置（静态资源缓存 1 年）
```

## 本地预览

```bash
# 任意一种本地 HTTP 服务器
python -m http.server 8080
# 或
npx serve .
```

浏览器访问 http://localhost:8080

## 重新生成资源

```bash
# 图片缩略图（依赖 sharp）
npm install
npm run thumbs

# 视频压缩（依赖 ffmpeg）
npm run videos
```

## 部署

托管在 [Vercel](https://vercel.com/)，连接 GitHub 仓库后自动部署。
