# Kuromi 的技术笔记

以文章为主的 Vue 3 技术博客，包含主题索引、可分享的搜索条件、文章目录、代码示例和深浅主题。真实浏览量统计可以按需接入。

## 本地开发

`package.json` 在 `my-vue3-project` 目录下。如果终端当前在上一级 `blog`，先运行 `cd my-vue3-project`，再执行下面的命令。启动后打开终端显示的 `Local` 地址。

```bash
# 安装依赖
npm ci

# 启动开发服务器
npm run serve

# 构建生产版本
npm run build

# 代码检查
npm run lint
```

## 写文章

文章在 `src/articles.json`。每篇有稳定的数字 `id`、标题 `title`、摘要 `summary`、分类 `category`、发布日期 `date`（`YYYY-MM-DD`）及标签 `tags`。可选字段 `updatedAt` 表示更新日期，`featured: true` 将文章放入首页精选。

`content` 是章节数组，每节用 `id`（英文短名，同篇内不重复）、`title` 和 `blocks` 描述；目录根据章节生成。正文块可选 `p`（`text`）、`list`（`items`）、`tip`（`text`）或 `code`（`language`、`label`、`text`）。代码里的换行用 `\n`，正文按纯文本渲染，不需要写 HTML。新增文章后重启统计服务，让它重新读取文章目录。

## 真实浏览量

- 「已发布文章」只统计 `src/articles.json` 中有章节正文的条目；空正文不进入公开索引，也不计入文章阅读量。修改文章时不要改已有 `id`，历史计数按文章 ID 关联。
- 「全站浏览量」是成功记录的页面访问次数，「文章阅读量」是已发布文章的正文页访问次数之和。每次刷新或进入另一个页面可以记一次；这不是独立访客数，不补算历史，也不保证排除机器流量。
- 统计接口只接收固定的页面标识，SQLite 只保存每种页面的累计次数；代码不设置统计 Cookie，不调用定位，不写入 IP、访客标识和来源 URL。托管平台的访问日志需另外检查。

### 本地试用

统计服务需要 Node.js 22.13+。在项目目录打开两个终端：

```bash
# 终端 1：统计服务
npm run analytics
```

```bash
# 终端 2：博客前端
npm run serve -- --host 127.0.0.1 --port 8080
```

打开终端显示的前端地址。进入首页或文章正文页后，计数会更新；也可以访问 `http://127.0.0.1:8787/v1/views` 查看汇总，读取汇总不会增加计数。重启统计服务不会清空 `.analytics-data/views.sqlite`。开发端默认访问 `http://127.0.0.1:8787`；若前端换端口，需修改服务的 `ANALYTICS_ORIGINS`（多个来源用逗号分隔）。`npm run test:analytics` 用于测试，不会修改日常计数。

### 上线接入

1. GitHub Pages 只托管 `dist/`；另在支持 Node.js 和持久磁盘的主机运行 `npm run analytics`。通过 HTTPS 对外提供接口，设置 `ANALYTICS_ORIGINS` 为博客实际来源（协议和主机，无路径）、设定监听地址/端口，并用 `ANALYTICS_DB_PATH` 指向持久磁盘上的数据库文件。SQLite 建议单实例运行，配置数据库备份。
2. 在博客仓库的 **Settings → Secrets and variables → Actions → Variables** 新建 `ANALYTICS_URL`，值是统计服务的 HTTPS 根地址（不带 `/v1/views`）。GitHub Actions 构建会读取这项变量；手动构建则可设置 `VUE_APP_ANALYTICS_URL`。不要在其中填写密钥。未配置时，生产站点不发送统计请求，浏览量显示 `—`。
3. 先在入口代理或 CDN 给 `POST /v1/views` 配置限流，并检查访问日志策略，再验证线上首页和正文的计数。来源校验只能限制浏览器跨站请求，不能防止伪造流量。

## 部署到 GitHub Pages

1. 新建独立仓库，只导入已脱敏的当前源码，不迁移旧 Git 历史，也不上传本地环境文件、凭据或 `.analytics-data/`。原项目的 `origin` 不用于此次发布。
2. 在新仓库的 **Settings → Pages** 中将发布源设为 **GitHub Actions**。个人私有仓库需要 GitHub Pro 才能启用 Pages；即使仓库私有，发布的博客仍然可以公开访问。
3. 在 **Actions → Deploy to GitHub Pages → Run workflow** 选择 `main` 手动启动。推送代码本身不会发布；工作流先检查代码和统计测试，再构建并只发布 `dist/`。
4. 工作流从 Pages 读取站点基路径：用户主页使用 `/`，项目站点使用对应子路径。普通本地开发保持 `/my-vue3-project/`；若要手动构建域名根目录版本，构建时设置 `PAGES_BASE_PATH=/`。

## 技术栈

- Vue 3 与 Vue Router 4（Hash 路由）
- Vue CLI 与原生 CSS
- Node.js 与 SQLite（可选的浏览量服务）

## Customize configuration

See [Configuration Reference](https://cli.vuejs.org/config/).
