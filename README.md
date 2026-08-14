# my-vue3-project

## 在线预览

项目已部署到 GitHub Pages：
**https://kryie729.github.io/my-vue3-project/**

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run serve

# 构建生产版本
npm run build

# 代码检查
npm run lint
```

## 部署到 GitHub Pages

本项目配置了两种部署方式，你可以任选其一：

### 方式一：GitHub Actions 自动部署（推荐）

每次推送代码到 `main` 分支时，GitHub Actions 会自动构建并部署。

1. 进入 GitHub 仓库 → **Settings** → **Pages**
2. **Source** 选择 **GitHub Actions**
3. 将代码推送到 `main` 分支：
   ```bash
   git add .
   git commit -m "配置 GitHub Pages 部署"
   git push origin main
   ```
4. 等待几分钟，访问 `https://kryie729.github.io/my-vue3-project/`

### 方式二：本地手动部署

```bash
# 安装 gh-pages（首次需要）
npm install -D gh-pages

# 一键构建并部署
npm run deploy
```

部署完成后，访问 `https://kryie729.github.io/my-vue3-project/`

## 技术栈

- Vue 3
- Vue Router 4
- Element Plus

## Customize configuration

See [Configuration Reference](https://cli.vuejs.org/config/).
