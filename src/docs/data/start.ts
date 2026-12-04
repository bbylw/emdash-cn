import type { DocGroup } from '../types'

export const startGroups: DocGroup[] = [
  {
    label: '开始使用',
    sections: [
      {
        slug: 'getting-started',
        title: '快速开始',
        description: '用 Starter 模板在本地创建一个 EmDash 站点，完成初始化并发布第一次修改。',
        blocks: [
          {
            type: 'p',
            text: '本教程使用 Starter 模板搭建一个 Node.js 站点，数据存放在 SQLite，媒体写入本地目录，因此不需要任何云账号即可走完全部流程。若你已有 Astro 站点，请直接阅读「添加到现有项目」一节。',
          },
          { type: 'h2', text: '环境要求' },
          {
            type: 'ul',
            items: [
              'Node.js 22.23.4 或更高版本，以及 npm。',
              '运行 node --version 确认输出不低于 v22.23.4。',
              '终端保持开启，Astro 默认在 http://localhost:4321/ 提供站点。',
            ],
          },
          {
            type: 'code',
            lang: 'bash',
            title: 'Terminal',
            code: `node --version
npm create emdash@latest
cd my-emdash-site
npm run dev`,
          },
          {
            type: 'ul',
            items: [
              '部署目标选择 Node.js，模板选择 Starter，包管理器沿用第一步检测到的结果。',
              '脚手架会在被 .gitignore 排除的 .env 中写入自动生成的 EMDASH_ENCRYPTION_KEY。',
              '若依赖安装失败，项目文件仍会保留，按脚手架打印的重试命令继续即可。',
            ],
          },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/pages/index.astro',
            code: `---
import { getEmDashCollection } from "emdash";

const { entries: posts, cacheHint } = await getEmDashCollection("posts", {
  orderBy: { published_at: "desc" },
});

if (Astro.cache?.enabled) Astro.cache.set(cacheHint);
---

<ul>
  {posts.map((post) => <li>{post.data.title}</li>)}
</ul>`,
          },
          {
            type: 'ul',
            items: [
              '打开 http://localhost:4321/_emdash/admin/，按向导填写站点标题与管理员邮箱。',
              '在浏览器提示时注册 passkey，随后进入仪表盘。',
              '打开 Posts 中的 Welcome，改标题后依次执行 Save 与 Publish changes，首页即可看到更新。',
            ],
          },
          {
            type: 'note',
            tone: 'warn',
            title: '保管好加密密钥',
            text: '不要把 .env 提交到版本库，部署前务必备份 EMDASH_ENCRYPTION_KEY。缺少该密钥时，EmDash 无法解密数据库中存储的插件密钥。',
          },
        ],
      },
      {
        slug: 'existing-project',
        title: '添加到现有项目',
        description: '在已有的 Astro 项目中接入 EmDash，并用一条已发布内容验证整条链路。',
        blocks: [
          {
            type: 'p',
            text: '本节以 Node.js 适配器、SQLite 和本地媒体存储为例，把 EmDash 加入一个已有的 Astro 项目。接入前请先提交或备份当前代码，因为该过程会把站点切换为 server 输出并改变构建与部署方式。',
          },
          {
            type: 'ul',
            items: [
              '需要 Astro 6 或更高版本；若使用 Astro 7.4 及以上，Node.js 需为 22.23.4 或更高。',
              '用 node --version 与 npx astro --version 同时确认两个版本。',
              '如果项目已经使用其他服务端适配器，不要重复添加第二个，按对应平台的部署要求处理。',
            ],
          },
          {
            type: 'code',
            lang: 'bash',
            title: 'Terminal',
            code: `npm install emdash @astrojs/node @astrojs/react react react-dom`,
          },
          {
            type: 'code',
            lang: 'js',
            title: 'astro.config.mjs',
            code: `import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [
    react(),
    emdash({
      database: sqlite({ url: "file:./data.db" }),
      storage: local({
        directory: "./uploads",
        baseUrl: "/_emdash/api/media/file",
      }),
    }),
  ],
});`,
          },
          {
            type: 'code',
            lang: 'ts',
            title: 'src/live.config.ts',
            code: `import { defineLiveCollection } from "astro:content";
import { emdashLoader } from "emdash/runtime";

export const collections = {
  _emdash: defineLiveCollection({ loader: emdashLoader() }),
};`,
          },
          {
            type: 'ul',
            items: [
              'admin 面板依赖 React，即使前台没有 React 组件也必须注册 react()。',
              '若项目已有 live.config.ts，只向 collections 中追加 _emdash 条目，不要覆盖整个文件。',
              'data.db 与 uploads/ 都应加入 .gitignore。',
            ],
          },
          {
            type: 'code',
            lang: 'bash',
            title: 'Terminal',
            code: `npx emdash secrets generate --write .env
npm run dev`,
          },
          {
            type: 'note',
            tone: 'info',
            title: '常见排障',
            text: 'admin 停在 Loading EmDash... 通常是 integrations 中漏了 react()；getEmDashCollection 报 live collection 错误，则检查 live.config.ts 是否导出 _emdash；本地正常但部署后看不到更新，确认页面未被预渲染且应用使用 server 输出。',
          },
        ],
      },
      {
        slug: 'upgrade-to-v1',
        title: '升级到 EmDash 1.0',
        description: '梳理 0.x 到 1.0 的破坏性变更、迁移步骤与升级后的验证方式。',
        blocks: [
          {
            type: 'p',
            text: 'EmDash 1.0 移除了 0.x 阶段弃用的 API，并把仅供 EmDash 自身加载的入口迁移到 emdash/internal/ 下。多数站点升级后可直接构建运行；若构建失败或启动报错，按下述破坏性变更逐项处理。',
          },
          {
            type: 'code',
            lang: 'bash',
            title: 'Terminal',
            code: `pnpm up --latest emdash @emdash-cms/cloudflare
pnpm build`,
          },
          {
            type: 'ul',
            items: [
              '将 emdash 及其他 EmDash 包更新到最新版本后重新构建。',
              '若部署流程会执行 emdash migrate，必须针对升级后构建产出的 .emdash/migrations.json 运行；旧版本写出的清单会被拒绝。',
              '完整的逐包变更记录见上游 releases 页面。',
            ],
          },
          { type: 'h2', text: '破坏性变更' },
          {
            type: 'ul',
            items: [
              '移除 cloudflareCache()：连同 @emdash-cms/cloudflare/cache 系列入口一并删除，改用 Astro Cloudflare 适配器的 cacheCloudflare()，它基于 Workers Cache；CF_ZONE_ID 与 CF_CACHE_PURGE_TOKEN 可删除，kvCache() 不受影响。',
              'Comments 与 CommentForm 不再从 emdash/ui 导出，改从 emdash/ui/comments 导入。',
              '移除 emdash dev 与 emdash auth secret：改用项目自身的 dev 脚本（如 pnpm dev 或 astro dev），并删除 package.json 中 emdash 下的 url 字段。已有的 EMDASH_AUTH_SECRET 应保留，以维持评论者 IP 哈希稳定；插件密钥改用 emdash secrets generate 生成。',
              '移除 experimental.registry：把配置原样搬到顶层 registry 选项，空壳 experimental: {} 一并删除。',
              '内部入口迁移到 emdash/internal/：如 emdash/routes/*、emdash/middleware/*、emdash/db/sqlite-migrations；Cloudflare 侧迁移执行器位于 @emdash-cms/cloudflare/internal/db/。',
            ],
          },
          {
            type: 'code',
            lang: 'js',
            title: 'astro.config.mjs',
            code: `import { cacheCloudflare } from "@astrojs/cloudflare/cache";

export default defineConfig({
  cache: {
    provider: cacheCloudflare(),
  },
});`,
          },
          {
            type: 'ul',
            items: [
              '为数据库、对象缓存或媒体重新配置时，使用 emdash/db 的 sqlite()、libsql()、postgres()，emdash/astro 的 memoryCache()，或 emdash/media 的 localMedia()。',
              '测试插件改用 @emdash-cms/plugin-test；若需在 EmDash 中间件之前执行自定义逻辑，使用 emdash() 的 middleware.outer 选项。',
              '启动后留意弃用告警：read:content、network:fetch、page:inject 等旧能力名在 1.x 仍可用，但会记录警告并提示新名称，例如 content:read。',
              '验证顺序：构建通过、启动无报错、admin 可登录、内容查询正常返回。',
            ],
          },
          {
            type: 'note',
            tone: 'warn',
            title: '先备份再动手',
            text: '破坏性变更涉及配置、导入路径与 CLI 命令。升级前备份数据库与密钥，并在预发环境完整演练一次构建、迁移与查询流程。',
          },
        ],
      },
      {
        slug: 'why-emdash',
        title: '为什么选择 EmDash',
        description: '从编辑模型、架构、运维要求与取舍角度评估 EmDash 是否适合你的项目。',
        blocks: [
          {
            type: 'p',
            text: 'EmDash 是面向 Astro 的内容管理系统，把编辑后台与站点放在同一个应用里。编辑在面板中保存内容，Astro 页面渲染时从数据库读取已发布版本，因此页面结构与设计仍由 Astro 组件掌控，EmDash 不是可视化页面搭建器。',
          },
          {
            type: 'ul',
            items: [
              '适合：站点基于 Astro；编辑需要脱离代码库管理内容；希望 CMS 与站点同应用、同部署；团队能自行运维数据库与媒体存储。',
              '不适合：项目不是 Astro；内容必须留在源码仓库；多个互不相关的前端需要独立部署的 CMS。',
              '它不运行 PHP、WordPress 主题或插件，只支持导入 WordPress 内容，主题与插件行为仍需在 Astro 侧重新实现。',
            ],
          },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/pages/posts/index.astro',
            code: `---
import { getEmDashCollection } from "emdash";

const { entries: posts } = await getEmDashCollection("posts", {
  orderBy: { published_at: "desc" },
});
---

{posts.map((post) => <h2>{post.data.title}</h2>)}`,
          },
          {
            type: 'table',
            headers: ['决策点', 'EmDash', '文件式 Astro 集合', '独立 Headless CMS'],
            rows: [
              ['编辑在哪里工作', 'Astro 应用提供的 admin 面板', '仓库文件与开发工具', 'CMS 厂商或独立运维的后台'],
              ['页面何时读取内容', '服务端渲染请求时', '开发或构建时', '构建或请求时经网络 API'],
              ['内容模型定义位置', 'EmDash 数据库，通过 admin 或 CLI', '仓库源码', 'CMS 配置'],
              ['团队需要运维什么', 'Astro 应用、数据库、媒体存储', 'Astro 应用与构建流水线', 'Astro 应用加 CMS 账号或服务'],
            ],
          },
          { type: 'h2', text: '托管与数据' },
          {
            type: 'ul',
            items: [
              'Cloudflare Workers：D1 存内容，R2 存媒体。',
              'Node.js：SQLite、libSQL 或 PostgreSQL 存内容，本地文件系统或兼容 S3 的服务存媒体。',
              '数据库同时保存内容模型。新增字段会保留既有条目，但在编辑或迁移写入值之前，旧条目的新字段为空。',
            ],
          },
          {
            type: 'note',
            tone: 'warn',
            title: '结构变更会影响已存数据',
            text: '删除字段会从所有条目中移除该字段的值，删除集合会连同其全部条目一并删除，多数字段类型变更需要规划内容迁移。生产环境操作前先备份并预演。',
          },
        ],
      },
      {
        slug: 'docs-mcp',
        title: '面向 AI 工具的文档 MCP',
        description: '把 AI 编程助手连接到 EmDash 官方文档，让它在写代码时检索真实文档而不是依赖训练记忆。',
        blocks: [
          {
            type: 'p',
            text: 'EmDash 文档站在 https://docs.emdashcms.com/mcp 提供公开的 Model Context Protocol 服务，无需鉴权、只读。它只检索文档，无法读取或修改你的站点内容；若要让助手管理内容，请另外接入站点自身的 MCP 服务。',
          },
          {
            type: 'table',
            headers: ['工具', '用途'],
            rows: [
              ['search_docs', '检索 EmDash 文档，返回相关片段、来源链接与匹配分数'],
            ],
          },
          {
            type: 'code',
            lang: 'bash',
            title: 'Terminal',
            code: `claude mcp add --transport http emdash-docs https://docs.emdashcms.com/mcp
codex mcp add emdash-docs --url https://docs.emdashcms.com/mcp`,
          },
          {
            type: 'code',
            lang: 'json',
            title: '.mcp.json',
            code: `{
  "mcpServers": {
    "emdash-docs": {
      "type": "http",
      "url": "https://docs.emdashcms.com/mcp"
    }
  }
}`,
          },
          {
            type: 'ul',
            items: [
              '用 npm create emdash 创建的项目已内置 .mcp.json、.cursor/mcp.json、.vscode/mcp.json，首次打开时接受工作区信任提示即可。',
              '其他客户端可手动添加远程端点：Cursor 与 Claude Code 使用 mcpServers，VS Code 使用 servers，OpenCode 使用 opencode.jsonc 的 mcp 字段。',
              '适合查阅 API、hook 名称、配置项、插件执行顺序、seed 文件写法与版本说明。',
            ],
          },
          {
            type: 'note',
            tone: 'info',
            title: '隐私',
            text: '查询会发送到 docs.emdashcms.com 并由 Cloudflare AI Search 处理。不要在查询中包含私有代码、密钥或用户数据，该工具用于文档检索而非代码分析。',
          },
        ],
      },
      {
        slug: 'agent-skills',
        title: 'Agent 技能',
        description: '安装 EmDash 的 Agent Skills，让 AI 编程助手在建站、写插件和迁移 WordPress 时遵循最新模式。',
        blocks: [
          {
            type: 'p',
            text: 'Agent Skill 是一组按需加载的指令与参考资料。安装 EmDash 技能后，助手在处理 schema、查询、插件和 CLI 时会采用当前版本的写法，而不是依赖训练数据中的旧示例。',
          },
          {
            type: 'table',
            headers: ['技能', '适用场景'],
            rows: [
              ['building-emdash-site', 'Schema 与 seed 文件、内容查询、Portable Text、菜单、分类、部署'],
              ['creating-plugins', '沙箱与原生插件：hooks、路由、存储、admin UI'],
              ['emdash-cli', '通过命令行管理 EmDash 站点'],
              ['upgrading-emdash', '升级依赖包、项目代码、技能与核心迁移'],
              ['wordpress-theme-to-emdash', '把 WordPress 主题迁移为 EmDash 站点'],
              ['wordpress-plugin-to-emdash', '把 WordPress 插件行为迁移到 EmDash'],
            ],
          },
          {
            type: 'ul',
            items: [
              '用 npm create emdash 创建的项目在 .agents/skills/ 中已包含 building-emdash-site、creating-plugins 与 emdash-cli，.claude/skills 是指向同一份文件的兼容链接。',
              '这些内置副本停留在项目创建时的版本；要更新或补充 WordPress 迁移技能，请从仓库重新安装。',
              'WordPress 迁移技能依赖 building-emdash-site 与 creating-plugins，应一同安装。',
            ],
          },
          {
            type: 'code',
            lang: 'sh',
            title: 'Terminal',
            code: `npx skills add emdash-cms/skills

codex plugin marketplace add emdash-cms/skills
codex plugin add emdash@emdash`,
          },
          {
            type: 'code',
            lang: 'sh',
            title: 'Terminal',
            code: `npx skills update
codex plugin marketplace upgrade emdash`,
          },
          {
            type: 'note',
            tone: 'info',
            title: '问题反馈',
            text: '技能维护在 EmDash 仓库的 skills/ 目录，问题与 PR 请提交到该仓库；emdash-cms/skills 仓库不接收 issue。Claude Code 安装后的技能会带 emdash: 前缀，例如 emdash:building-emdash-site。',
          },
        ],
      },
    ],
  },
  {
    label: '从其他平台而来',
    sections: [
      {
        slug: 'coming-from/wordpress',
        title: '面向 WordPress 开发者',
        description: '把 WordPress 的内容、模板与扩展概念映射到 EmDash 与 Astro 站点。',
        blocks: [
          {
            type: 'p',
            text: 'EmDash 保留了文章、页面、分类法、菜单、媒体与修订等熟悉概念，主题层则交给 Astro：路由、布局、组件与服务端渲染都由 Astro 文件决定。PHP 模板选择变成显式路由，模板片段变成导入的组件，代码与数据库内容分开部署。',
          },
          {
            type: 'table',
            headers: ['WordPress', 'EmDash 与 Astro'],
            rows: [
              ['Post type', 'EmDash collection'],
              ['Post meta', 'Collection field'],
              ['Category 或 Tag', 'EmDash taxonomy'],
              ['WP_Query', 'getEmDashCollection()'],
              ['the_content()', '<PortableText />'],
              ['Template hierarchy', 'src/pages/ 下的文件'],
              ['header.php 与 footer.php', 'Astro layout'],
              ['wp_nav_menu()', 'getMenu()'],
              ['Options API', 'Site settings，或插件的 ctx.kv'],
            ],
          },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/pages/posts/index.astro',
            code: `---
import { getEmDashCollection } from "emdash";

const { entries: posts, error } = await getEmDashCollection("posts", {
  orderBy: { published_at: "desc" },
  limit: 10,
});

if (error) throw error;
---

{posts.map((post) => (
  <article>
    <h2><a href={\`/posts/\${post.id}\`}>{post.data.title}</a></h2>
    {post.data.excerpt && <p>{post.data.excerpt}</p>}
  </article>
))}`,
          },
          {
            type: 'table',
            headers: ['WordPress 模板文件', '对应路由文件'],
            rows: [
              ['front-page.php 或 home.php', 'src/pages/index.astro'],
              ['single.php', 'src/pages/posts/[slug].astro'],
              ['archive.php', 'src/pages/posts/index.astro'],
              ['page.php', 'src/pages/pages/[slug].astro'],
              ['search.php', 'src/pages/search.astro'],
              ['404.php', 'src/pages/404.astro'],
            ],
          },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/layouts/Base.astro',
            code: `---
import { getMenu, getSiteSettings } from "emdash";
import { WidgetArea } from "emdash/ui";

const [primary, settings] = await Promise.all([
  getMenu("primary"),
  getSiteSettings(),
]);
---

<a href="/">{settings.logo?.url ? settings.title : settings.title}</a>
<nav>{primary?.items.map((item) => <a href={item.url}>{item.label}</a>)}</nav>
<aside><WidgetArea name="sidebar" /></aside>`,
          },
          {
            type: 'ul',
            items: [
              '后台侧边栏的 Import 可进入 Import from WordPress：上传 Tools 导出的 WXR 文件，或在 WordPress 安装 EmDash Exporter 插件后用应用密码连接。',
              '导入时 WordPress 的 publish 映射为 published；draft、pending、private、future、trash 及未知状态都会转为草稿，受密码保护的文章同样导入为草稿。',
              '进入 Content Types 可创建带类型字段的集合，并启用草稿、修订、定时发布、搜索、SEO 或评论。',
            ],
          },
          {
            type: 'note',
            tone: 'warn',
            title: '验证完成前保留 WordPress',
            text: '在 EmDash 中核对内容、作者、分类、菜单、链接与已下载媒体之前，保持 WordPress 站点及其媒体可访问，再考虑切换 DNS 或下线旧站。',
          },
        ],
      },
      {
        slug: 'coming-from/astro-for-wp-devs',
        title: '面向 WordPress 开发者的 Astro',
        description: '用熟悉的 WordPress 模板概念理解 EmDash 站点使用的 Astro 组件、布局与路由。',
        blocks: [
          {
            type: 'p',
            text: 'Astro 为 EmDash 站点提供页面、布局、组件与服务端渲染。本节假设你已了解 WordPress 主题和 PHP 模板，重点说明当前模板实际用到的 Astro 写法；与 EmDash 无关的框架特性请查阅 Astro 官方文档。',
          },
          {
            type: 'table',
            headers: ['WordPress', 'Astro', '用途'],
            rows: [
              ['index.php、single.php、page.php', 'src/pages/', 'URL 路由'],
              ['template-parts/', 'src/components/', '可复用标记'],
              ['header.php 与 footer.php', 'src/layouts/', '共享页面外壳'],
              ['style.css', 'src/styles/', '站点样式'],
              ['插件与数据库设置', 'astro.config.mjs', '集成与服务端适配器'],
              ['主题初始化数据', 'seed/seed.json', '集合、菜单与示例内容'],
            ],
          },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/components/PostCard.astro',
            code: `---
interface Props {
  title: string;
  excerpt?: string;
  href: string;
}

const { title, excerpt, href } = Astro.props;
---

<article>
  <h2><a href={href}>{title}</a></h2>
  {excerpt && <p>{excerpt}</p>}
</article>`,
          },
          {
            type: 'table',
            headers: ['目标', 'Astro 写法'],
            rows: [
              ['输出一个值', '{post.data.title}'],
              ['存在时才渲染', '{post.data.excerpt && <p>{post.data.excerpt}</p>}'],
              ['二选一渲染', '{posts.length === 0 ? <p>No posts yet.</p> : <PostList />}'],
              ['渲染列表', '{posts.map((post) => <PostCard title={post.data.title} href={"/posts/" + post.id} />)}'],
            ],
          },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/pages/posts/[slug].astro',
            code: `---
import { decodeSlug, getEmDashEntry } from "emdash";
import { PortableText } from "emdash/ui";
import Base from "../../layouts/Base.astro";

const slug = decodeSlug(Astro.params.slug);
if (!slug) return Astro.rewrite("/404");

const { entry: post, error } = await getEmDashEntry("posts", slug);
if (error) throw error;
if (!post) return Astro.rewrite("/404");
---

<Base title={post.data.title}>
  <h1>{post.data.title}</h1>
  <PortableText value={post.data.content} />
</Base>`,
          },
          {
            type: 'note',
            tone: 'info',
            title: '服务端渲染优先',
            text: '当前模板在 astro.config.mjs 中使用 output: "server"，页面每次请求都可查询数据库，已发布内容无需重新构建。除非刻意把 EmDash 当作构建期数据源，否则不要在主题路由中加入 getStaticPaths()。Astro 的值默认会被转义，富文本请用 PortableText 渲染，不要直接注入 HTML。',
          },
        ],
      },
      {
        slug: 'coming-from/astro',
        title: '面向 Astro 开发者',
        description: '为服务端渲染的 Astro 站点加入数据库驱动、由编辑管理的内容能力。',
        blocks: [
          {
            type: 'p',
            text: 'EmDash 在 Astro 站点之上增加 admin 应用、数据库集合、媒体、菜单、分类法、站点设置、修订与预览；页面和组件仍然是普通的 Astro 文件。Astro 继续负责路由、布局、渲染、样式与部署适配器。',
          },
          {
            type: 'table',
            headers: ['能力', '提供内容'],
            rows: [
              ['Admin', '/_emdash/admin 下的集合、媒体、菜单、分类与设置管理'],
              ['数据库集合', '编辑管理、在请求时查询的内容'],
              ['媒体库', '存储图片与文件，并向模板提供媒体字段值'],
              ['草稿、修订与预览', '发布前的编辑工作流'],
              ['菜单与 Widget 区域', '条目字段之外、可排序编辑的站点区域'],
              ['插件', 'hooks、路由、存储与可选的 admin 扩展'],
            ],
          },
          {
            type: 'table',
            headers: ['对比项', 'Astro 内容集合', 'EmDash 集合'],
            rows: [
              ['存储', '项目中的文件', 'SQL 数据库'],
              ['编辑方式', '仓库工作流', 'EmDash admin'],
              ['查询函数', 'getCollection()', 'getEmDashCollection()'],
              ['富文本', 'Markdown 或 MDX', 'Portable Text'],
              ['交付方式', '构建期或 live loader', '运行时 live loader'],
            ],
          },
          {
            type: 'code',
            lang: 'js',
            title: 'astro.config.mjs',
            code: `import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [
    react(),
    emdash({
      database: sqlite({ url: "file:./data.db" }),
      storage: local({
        directory: "./uploads",
        baseUrl: "/_emdash/api/media/file",
      }),
    }),
  ],
});`,
          },
          {
            type: 'code',
            lang: 'ts',
            title: 'src/live.config.ts',
            code: `import { defineLiveCollection } from "astro:content";
import { emdashLoader } from "emdash/runtime";

export const collections = {
  _emdash: defineLiveCollection({ loader: emdashLoader() }),
};`,
          },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/pages/posts/index.astro',
            code: `---
import { getEmDashCollection } from "emdash";

const { entries: posts, error, cacheHint } = await getEmDashCollection("posts", {
  orderBy: { published_at: "desc" },
  limit: 10,
});

if (error) throw error;
if (Astro.cache?.enabled) Astro.cache.set(cacheHint);
---

{posts.map((post) => (
  <a href={\`/posts/\${post.id}\`}>{post.data.title}</a>
))}`,
          },
          {
            type: 'note',
            tone: 'warn',
            title: '两种插件格式不要混用',
            text: '沙箱插件使用 emdash-plugin.jsonc 加默认导出的 src/plugin.ts；原生插件导出描述符工厂与基于 definePlugin() 的 createPlugin()。新增插件前先阅读插件格式选择指南，不要把原生 definePlugin() 示例复制进沙箱包。另请注意，entry.id 是 Astro 的路由标识（通常是 slug），数据库内容 ID 是 entry.data.id。',
          },
        ],
      },
    ],
  },
]
