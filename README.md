# EmDash

一个基于 [Astro](https://astro.build/) 构建的全栈 TypeScript CMS。EmDash 吸取了让 WordPress 立于不败之地的核心理念——可扩展性、后台管理体验、插件生态——并把这些理念重新构建在 serverless、类型安全的基础之上。插件运行在沙箱化的 Worker 隔离环境中，从而解决了 WordPress 插件架构固有的安全难题。

## 快速开始

```bash
npm create emdash@latest
```

或者直接部署到你的 Cloudflare 账户：

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/emdash-cms/templates/tree/main/blog-cloudflare)

EmDash 可运行在 Cloudflare（D1 + R2 + Workers）上，也可运行在任意带有 SQLite 的 Node.js 服务器上。没有 PHP，没有独立的主机层级——只需部署你的 Astro 站点即可。

## 模板

EmDash 内置三款入门模板：

<table>
<tr>
<td width="33%" valign="top">

### 博客

<a href="https://github.com/emdash-cms/emdash/tree/main/assets/templates/blog/latest"><img src="https://raw.githubusercontent.com/emdash-cms/emdash/main/assets/templates/blog/latest/homepage-light-desktop.jpg" alt="Blog template" width="100%"></a>

一款经典博客，带有侧边栏小组件、搜索和 RSS。

- 分类与标签
- 全文搜索
- 评论就绪
- RSS 订阅
- 深色 / 浅色模式

</td>
<td width="33%" valign="top">

### 营销

<a href="https://github.com/emdash-cms/emdash/tree/main/assets/templates/marketing/latest"><img src="https://raw.githubusercontent.com/emdash-cms/emdash/main/assets/templates/marketing/latest/homepage-light-desktop.jpg" alt="Marketing template" width="100%"></a>

以照片为主、由模块化区块搭建的着陆页。

- 带照片与行动号召（CTA）的主视觉
- Logo 墙、功能与数据区块
- 文本与照片区块
- 定价、常见问题与结尾 CTA
- 深色 / 浅色模式

</td>
<td width="33%" valign="top">

### 作品集

<a href="https://github.com/emdash-cms/emdash/tree/main/assets/templates/portfolio/latest"><img src="https://raw.githubusercontent.com/emdash-cms/emdash/main/assets/templates/portfolio/latest/work-light-desktop.jpg" alt="Portfolio template" width="100%"></a>

用于展示创意作品的视觉化作品集。

- 项目网格
- 标签筛选
- 案例研究页面
- RSS 订阅
- 深色 / 浅色模式
  <br /><br />

</td>
</tr>
</table>

## 为什么选择 EmDash？

**WordPress 是为另一个时代而生的。** 如今运行 WordPress，意味着要在 JavaScript 之外同时管理 PHP、层层叠加缓存才能获得勉强可接受的性性能，还要时刻警惕[96% 的 WordPress 安全漏洞来自插件](https://patchstack.com/whitepaper/state-of-wordpress-security-in-2024/)。EmDash 就是一句话：如果用今天的工具从零开始，WordPress 会长成什么样子。

**沙箱化插件。** WordPress 插件对数据库、文件系统和用户数据拥有完全访问权限。一个存在漏洞的插件就可能让整个站点沦陷。EmDash 插件通过 Dynamic Worker Loaders 运行在隔离的 [Worker 沙箱](https://developers.cloudflare.com/workers/runtime-apis/bindings/worker-loader/) 中，每个插件都带有声明式的能力清单。一个请求了 `content:read` 和 `email:send` 的插件，就只能做这两件事，仅此而已。

```typescript
export default () =>
	definePlugin({
		id: "notify-on-publish",
		capabilities: ["content:read", "email:send"],
		hooks: {
			"content:afterSave": async (event, ctx) => {
				if (event.content.status !== "published") return;
				await ctx.email.send({
					to: "editors@example.com",
					subject: `New post: ${event.content.title}`,
				});
			},
		},
	});
```

**结构化内容，而非序列化的 HTML。** WordPress 将富文本以 HTML 形式存储，并将元数据嵌入注释中——把你的内容与它的 DOM 表现形式死死绑定。EmDash 使用 [Portable Text](https://www.portabletext.org/)，这是一种将内容与呈现解耦的结构化 JSON 格式。你的内容无需解析 HTML，即可渲染为网页、移动应用、邮件或 API 响应。

**为 Agent 而生。** EmDash 发布 [Agent 技能](https://docs.emdashcms.com/agent-skills)，让编码助手学会它的 API；同时提供让 Agent 以编程方式管理内容与 Schema 的 CLI，并附带一个内置的 [MCP server](https://modelcontextprotocol.io/)，使 Claude、ChatGPT 等 AI 工具能够直接与你的站点交互。

**随处可运行。** EmDash 在每一层都使用可移植的抽象——SQL 用 Kysely，存储用 S3 API——这些抽象可与 SQLite、D1、Turso、PostgreSQL、R2、AWS S3 或本地文件协同工作。它在 Cloudflare 上表现最佳，但并不被其锁定。

## 工作原理

EmDash 是一个 Astro 集成。把它加入配置，你就能得到一个完整的 CMS：后台管理面板、REST API、身份认证、媒体库以及插件系统。

```typescript
// astro.config.mjs
import emdash from "emdash/astro";
import { d1 } from "emdash/db";

export default defineConfig({
	integrations: [emdash({ database: d1() })],
});
```

内容类型定义在数据库中，而非代码里。非开发人员可以通过后台 UI 创建和修改集合。每个集合都会获得一张带有类型化列的真实 SQL 表。开发人员可以从实时 Schema 生成 TypeScript 类型：

```bash
npx emdash types
```

使用 Astro 的 Live Collections 查询内容——无需重新构建，也无需单独的 API：

```astro
---
import { getEmDashCollection } from "emdash";
const { entries: posts } = await getEmDashCollection("posts");
---

{posts.map((post) => <article>{post.data.title}</article>)}
```

## 功能特性

**内容** —— 博客文章、页面、自定义内容类型。通过 TipTap 进行富文本编辑，并采用 Portable Text 存储。支持修订版本、草稿、定时发布、全文搜索（FTS5）以及行内可视化编辑。

**后台** —— 完整的后台管理面板，包含可视化 Schema 构建器、媒体库（通过签名 URL 拖拽上传）、导航菜单、分类法、小组件，以及 WordPress 导入向导。

**认证** —— 以 Passkey（WebAuthn）为主，并提供 OAuth 与魔法链接作为 fallback。基于角色的访问控制：管理员、编辑、作者、贡献者。

**插件** —— `definePlugin()` API，带有生命周期钩子、KV 存储、设置项、后台页面、仪表盘小组件、自定义块类型以及 API 路由。在 Cloudflare 上通过 Dynamic Worker Loaders 实现沙箱化执行，在 Node.js 上则通过 `workerd` 子进程实现沙箱化执行。

**Agent** —— 用于 AI 辅助站点、插件与主题开发的 [Agent 技能](https://github.com/emdash-cms/skills)。用于以编程方式管理站点的 CLI。内置 MCP server，实现直接的 AI 工具集成。

**WordPress 迁移** —— 可从 WXR 导出文件、WordPress REST API 或 WordPress.com 导入文章、页面、媒体与分类法。Agent 技能可协助移植插件与主题。

## 可移植的平台

| 层级     | Cloudflare                  | 同时兼容                                          |
| -------- | --------------------------- | ------------------------------------------------- |
| 数据库   | D1                          | SQLite、Turso/libSQL、PostgreSQL                  |
| 存储     | R2                          | AWS S3、任意兼容 S3 的服务、本地文件系统          |
| 会话     | KV                          | Redis、基于文件                                   |
| 插件     | Worker 隔离环境（沙箱化）   | `workerd` 子进程（沙箱化）                       |

## 当前状态

EmDash 已**稳定**，可用于生产环境。核心包（`emdash`、`create-emdash`，以及 `@emdash-cms` 的 admin、auth、blocks 和 Cloudflare 包）遵循[语义化版本](https://semver.org/)：破坏性变更只出现在大版本中，并在变更日志中注明。第一方插件与插件工具仍处于 `0.x`，可能在次版本之间发生变化。

我们欢迎任何形式的贡献、反馈、插件、主题与想法。

```bash
npm create emdash@latest
```

查看[文档](https://docs.emdashcms.com/)以获取指南、API 参考以及插件开发相关内容。

## 开发

这是一个 pnpm monorepo。如需参与贡献：

```bash
git clone https://github.com/emdash-cms/emdash.git && cd emdash
pnpm install
pnpm build
```

运行主要开发演示（`demos/simple/`；Node.js + SQLite，无需 Cloudflare 账户）：

```bash
pnpm --filter emdash-demo dev
```

在 [http://localhost:4321/\_emdash/admin](http://localhost:4321/_emdash/admin) 打开后台管理面板。

```bash
pnpm test          # 运行全部测试
pnpm typecheck     # 类型检查
pnpm lint:quick    # 快速 lint（< 1 秒）
pnpm format        # 使用 oxfmt 格式化
```

查看 [CONTRIBUTING.md](https://github.com/emdash-cms/emdash/blob/main/CONTRIBUTING.md) 获取完整的贡献者指南。

## 仓库结构

```
packages/
  core/           Astro 集成、API、后台 UI、CLI
  auth/           认证库
  blocks/         Portable Text 块定义
  cloudflare/     Cloudflare 适配器（D1、R2、Worker Loader）
  plugins/        官方插件（表单、嵌入、SEO、审计日志等）
  create-emdash/  npm create emdash 脚手架
  gutenberg-to-portable-text/  WordPress 块转换器

templates/        入门模板（博客、营销、作品集、starter、空白）
demos/            开发与示例站点
docs/             文档站点（Starlight）
```
