import type { DocGroup } from '../types'

export const themeGroup: DocGroup = {
  label: '主题',
  sections: [
    {
      slug: 'themes/overview',
      title: '主题概览',
      description: 'EmDash 主题是一个以 create-astro 模板分发的完整 Astro 项目，包含公开路由、运行时配置和可选的 seed 文件。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash 没有运行时的主题包或模板继承体系。脚手架生成后，主题文件就属于站点本身，可以直接修改布局、组件、样式和 Astro 配置。一个主题通常同时服务于站点展示和内容模型初始化。',
        },
        { type: 'h2', text: '主题内容' },
        {
          type: 'ul',
          items: [
            '`astro.config.mjs` 配置服务端输出、部署适配器、EmDash、数据库和存储。',
            '`src/live.config.ts` 注册 `_emdash` live collection，供内容查询使用。',
            '`src/pages/` 定义公开路由，`src/layouts/` 与 `src/components/` 存放共享界面。',
            '`seed/seed.json` 可声明初始集合、字段、站点设置、分类法、菜单、重定向、小工具区域、区块和示例内容。',
            '`package.json#emdash.seed` 指向实际使用的 seed 文件。',
          ],
        },
        {
          type: 'code',
          lang: 'bash',
          title: '安装博客模板',
          code: `npm create astro@latest -- --template @emdash-cms/template-blog

# Cloudflare Workers 版本
npm create astro@latest -- --template @emdash-cms/template-blog-cloudflare`,
        },
        {
          type: 'table',
          headers: ['用途', 'Node.js 包', 'Cloudflare 包'],
          rows: [
            ['空白项目', '@emdash-cms/template-blank', '暂无对应模板'],
            ['基础页面站点', '@emdash-cms/template-starter', '@emdash-cms/template-starter-cloudflare'],
            ['文章、页面、分类与标签', '@emdash-cms/template-blog', '@emdash-cms/template-blog-cloudflare'],
            ['作品集', '@emdash-cms/template-portfolio', '@emdash-cms/template-portfolio-cloudflare'],
            ['基于版本化区块的营销页', '@emdash-cms/template-marketing', '@emdash-cms/template-marketing-cloudflare'],
          ],
        },
        { type: 'h2', text: '首次安装' },
        {
          type: 'ul',
          items: [
            '构建时按顺序查找 seed：`.emdash/seed.json`、`package.json#emdash.seed`、`seed/seed.json`，都找不到时使用内置默认 seed。',
            '安装依赖并运行 `npm run dev`，打开 `http://localhost:4321/_emdash/admin`。首次访问会跳转到安装向导。',
            '安装向导读取 seed 元数据，让管理员填写站点身份和管理员账号，并决定是否导入示例内容。',
            'seed 只应用到空数据库，后续启动不会再次写入已有站点。',
          ],
        },
        {
          type: 'note',
          text: 'seed 是初始安装数据，不是部署迁移系统。站点上线后要修改内容模型，应通过 EmDash 管理面板或 schema 命令完成，再导出新的基线 seed。',
          tone: 'warn',
          title: '不要把 seed 当成迁移',
        },
      ],
    },
    {
      slug: 'themes/creating-themes',
      title: '创建主题',
      description: '把完整的 Astro 站点整理成可复用的模板，并附带一份与其路由和组件匹配的初始内容模型。',
      blocks: [
        {
          type: 'p',
          text: '开发主题时，先把它当成一个真实站点来构建和测试，确认路由、内容查询和视觉表现都正常，再补齐 seed 与模板元数据。Node.js 与 Cloudflare 变体应保持数据库、存储、适配器和中间件配置成组出现。',
        },
        { type: 'h2', text: '从现有模板开始' },
        {
          type: 'code',
          lang: 'bash',
          title: '选择最接近的模板',
          code: `# 内容站点
npm create astro@latest -- --template @emdash-cms/template-blog

# 目标是 Cloudflare Workers、D1 与 R2 时
npm create astro@latest -- --template @emdash-cms/template-blog-cloudflare`,
        },
        { type: 'h2', text: '保留模板结构' },
        {
          type: 'code',
          lang: 'text',
          title: '博客模板关键路径',
          code: `astro.config.mjs
emdash-env.d.ts
package.json
seed/
  seed.json
src/
  components/
    PostCard.astro
  layouts/
    Base.astro
  live.config.ts
  pages/
    index.astro
    posts/index.astro
    posts/[slug].astro
    category/[slug].astro
    tag/[slug].astro
    pages/[slug].astro
    search.astro
  styles/`,
        },
        { type: 'h2', text: '声明 seed 路径' },
        {
          type: 'code',
          lang: 'json',
          title: 'package.json',
          code: `{
  "name": "@example/emdash-theme-publication",
  "private": true,
  "type": "module",
  "emdash": {
    "seed": "seed/seed.json"
  }
}`,
        },
        {
          type: 'note',
          text: '主题内容路由使用 `output: "server"`，每次请求都查询实时内容，不要给内容路由添加 `getStaticPaths()`，除非模板刻意只把 EmDash 当作构建期数据源。查询排序使用 `orderBy: { published_at: "desc" }`，不要使用 `sort`、`sortBy` 或 JavaScript 回调。',
          tone: 'info',
          title: '服务端渲染',
        },
      ],
    },
    {
      slug: 'themes/seed-files',
      title: 'Seed 文件格式',
      description: 'seed 文件描述站点的初始内容模型和可选示例数据，构建时被内联进产物，只在首次安装或显式 seed 命令中应用。',
      blocks: [
        {
          type: 'p',
          text: '当前模板把 seed 放在 `seed/seed.json`，并通过 `package.json#emdash.seed` 指向它。seed 不是每次部署都会执行的迁移，重复部署不会覆盖已有站点的内容。',
        },
        { type: 'h2', text: '文件查找顺序' },
        {
          type: 'ul',
          items: [
            '`.emdash/seed.json`。',
            '`package.json#emdash.seed` 指定的路径。',
            '约定的 `seed/seed.json`。',
            '以上都不存在时使用 EmDash 内置默认 seed。',
          ],
        },
        { type: 'h2', text: '根结构' },
        {
          type: 'code',
          lang: 'json',
          title: 'seed/seed.json',
          code: `{
  "$schema": "https://emdashcms.com/seed.schema.json",
  "version": "1",
  "defaultLocale": "en",
  "meta": {
    "name": "Publication",
    "description": "A publication seed",
    "author": "Example Studio"
  },
  "settings": {},
  "blockTypes": [],
  "collections": [],
  "relations": [],
  "taxonomies": [],
  "bylines": [],
  "content": {},
  "menus": [],
  "redirects": [],
  "widgetAreas": [],
  "sections": []
}`,
        },
        {
          type: 'table',
          headers: ['属性', '必填', '用途'],
          rows: [
            ['version', '是', 'seed 格式版本，唯一可接受值为 "1"'],
            ['defaultLocale', '否', '未显式声明 locale 的行使用的语言区域'],
            ['meta', '否', '安装向导展示的名称、描述和作者'],
            ['collections', '否', '集合与字段定义'],
            ['content', '否', '按集合 slug 分组的示例条目'],
            ['menus / redirects / widgetAreas / sections', '否', '导航、重定向、小工具区域和可复用区块'],
          ],
        },
        { type: 'h2', text: '集合定义' },
        {
          type: 'code',
          lang: 'json',
          title: '最小集合',
          code: `{
  "version": "1",
  "collections": [
    {
      "slug": "posts",
      "label": "Posts",
      "labelSingular": "Post",
      "supports": ["drafts", "revisions", "search", "seo"],
      "urlPattern": "/posts/{slug}",
      "fields": [
        { "slug": "title", "label": "Title", "type": "string", "required": true },
        { "slug": "content", "label": "Content", "type": "portableText" }
      ]
    }
  ]
}`,
        },
      ],
    },
    {
      slug: 'themes/porting-wp-themes',
      title: '移植 WordPress 主题',
      description: '把 WordPress 主题拆解为设计、路由模板和由数据库管理的功能，最终得到一个使用 EmDash 查询的完整 Astro 项目。',
      blocks: [
        {
          type: 'p',
          text: '移植的目标不是加载 PHP 主题，而是用 Astro 路由和组件重建同样的页面。先导入代表性内容，记录文章类型、分类法、固定链接规则、菜单、小工具区域、Customizer 值、短代码和插件生成的标记，再逐个转换。',
        },
        { type: 'h2', text: '先梳理内容与 URL' },
        {
          type: 'table',
          headers: ['WordPress 模板', 'EmDash 模板路径'],
          rows: [
            ['front-page.php 或 home.php', 'src/pages/index.astro'],
            ['single.php', 'src/pages/posts/[slug].astro'],
            ['archive.php', 'src/pages/posts/index.astro'],
            ['page.php', 'src/pages/pages/[slug].astro'],
            ['category.php / tag.php', 'src/pages/category/[slug].astro / src/pages/tag/[slug].astro'],
            ['search.php / 404.php', 'src/pages/search.astro / src/pages/404.astro'],
            ['header.php 与 footer.php', 'src/layouts/Base.astro'],
            ['template-parts/content.php', 'src/components/PostCard.astro 或其他组件'],
          ],
        },
        { type: 'h2', text: '提取设计' },
        {
          type: 'ul',
          items: [
            '收集 `style.css`、被引入的样式表、`theme.json`、模板标记、字体、图标和图片及其许可证。',
            '把设计 token 写入 Astro 项目的 CSS，并在 `src/layouts/Base.astro` 中建立共享文档外壳。',
            '把重复的模板片段先转成组件，再展开各个路由，避免在每个页面重复复制标记。',
            '不要照搬 WordPress 生成的 class 名或不再需要的 JavaScript，只保留可观察的布局与交互。',
          ],
        },
        { type: 'h2', text: '转换查询' },
        {
          type: 'code',
          lang: 'astro',
          title: 'src/pages/posts/index.astro',
          code: `---
import { getEmDashCollection } from "emdash";

const { entries: posts, error, cacheHint } = await getEmDashCollection("posts", {
  orderBy: { published_at: "desc" },
  limit: 12,
});

if (error) throw error;
if (Astro.cache?.enabled) Astro.cache.set(cacheHint);
---

{posts.map((post) => (
  <article>
    <h2><a href={"/posts/" + post.id}>{post.data.title}</a></h2>
  </article>
))}`,
        },
        {
          type: 'note',
          text: 'Astro 路由是显式文件，不存在 WordPress 模板继承的自动等价物，需要为每种内容类型选定 URL 并让 seed 的 `urlPattern` 与重定向规则保持一致。菜单用 `getMenu()`、小工具区域用 `WidgetArea`、站点身份用 `getSiteSettings()`，不要把这些值硬编码。',
          tone: 'info',
          title: '动态功能',
        },
      ],
    },
  ],
}

export const deploymentGroup: DocGroup = {
  label: '部署',
  sections: [
    {
      slug: 'deployment/cloudflare',
      title: '部署到 Cloudflare',
      description: '在 Cloudflare Workers 上运行 EmDash，使用 D1 保存数据、R2 保存媒体，并按需接入 Hyperdrive 和 Dynamic Worker 沙箱。',
      blocks: [
        {
          type: 'p',
          text: 'Cloudflare 模板已经包含 Worker 入口、命名的 D1 与 R2 绑定，以及用于协同编辑的 Durable Object 绑定。首次部署时，Wrangler 会按配置名称创建 D1 数据库和 R2 桶；如果站点必须复用已有的 PostgreSQL，则改用 Hyperdrive 适配器。',
        },
        { type: 'h2', text: '配置绑定' },
        {
          type: 'code',
          lang: 'jsonc',
          title: 'wrangler.jsonc',
          code: `{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "my-emdash-site",
  "main": "./src/worker.ts",
  "compatibility_date": "2026-02-24",
  "compatibility_flags": ["nodejs_compat"],
  "d1_databases": [
    { "binding": "DB", "database_name": "my-emdash-site" }
  ],
  "r2_buckets": [
    { "binding": "MEDIA", "bucket_name": "my-emdash-media" }
  ],
  "durable_objects": {
    "bindings": [{ "name": "EMDASH_ROOMS", "class_name": "EmDashRoom" }]
  },
  "exports": {
    "EmDashRoom": { "type": "durable-object", "storage": "sqlite" }
  },
  "worker_loaders": [{ "binding": "LOADER" }],
  "triggers": { "crons": ["* * * * *"] }
}`,
        },
        { type: 'h2', text: '配置 EmDash' },
        {
          type: 'code',
          lang: 'js',
          title: 'astro.config.mjs',
          code: `import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import emdash from "emdash/astro";
import { d1, r2, sandbox } from "@emdash-cms/cloudflare";

export default defineConfig({
  output: "server",
  adapter: cloudflare(),
  integrations: [
    react(),
    emdash({
      database: d1({ binding: "DB" }),
      storage: r2({ binding: "MEDIA" }),
      sandboxRunner: sandbox(),
    }),
  ],
});`,
        },
        { type: 'h2', text: 'Worker 入口与部署' },
        {
          type: 'code',
          lang: 'ts',
          title: 'src/worker.ts',
          code: `export {
  EmDashWorker as default,
  EmDashRoom,
  EmDashRoomSite,
  PluginBridge,
} from "@emdash-cms/cloudflare/worker";`,
        },
        {
          type: 'ul',
          items: [
            '`DB`、`MEDIA` 和 `LOADER` 必须与 EmDash 适配器读取的绑定名一致，`EMDASH_ROOMS` 绑定协同编辑房间。',
            '执行 `pnpm build` 和 `pnpm wrangler deploy`。默认 `auto` 迁移模式会在首个请求时应用待执行的核心迁移。',
            'Cron Trigger 负责定时发布、插件任务、备份和维护；`EmDashWorker` 作为默认导出还能清理 Workers Cache。',
            '启用沙箱插件时，`LOADER` 会让每个插件作为 Dynamic Worker 运行，需要 Workers Paid 计划。',
            '没有使用市场、注册表或沙箱插件时，可以省略 `sandboxRunner` 和 `LOADER` 绑定。',
          ],
        },
      ],
    },
    {
      slug: 'deployment/nodejs',
      title: '部署到 Node.js',
      description: '在常驻 Node.js 服务上运行 EmDash，使用 SQLite、PostgreSQL 或 libSQL，并按需选择本地磁盘或 S3 兼容存储。',
      blocks: [
        {
          type: 'p',
          text: '单台服务器最常见的选择是 SQLite 加本地存储。多个实例需要共享数据库时改用 PostgreSQL 或 libSQL；媒体需要独立于服务器磁盘时改用 S3 兼容存储。内置全文检索只在支持 FTS5 的 SQLite 系列数据库上可用，PostgreSQL 不支持。',
        },
        { type: 'h2', text: '配置站点' },
        {
          type: 'code',
          lang: 'js',
          title: 'astro.config.mjs',
          code: `import { defineConfig } from "astro/config";
import node from "@astrojs/node";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [
    emdash({
      database: sqlite({ url: "file:./data/emdash.db" }),
      storage: local({
        directory: "./data/uploads",
        baseUrl: "/_emdash/api/media/file",
      }),
    }),
  ],
});`,
        },
        { type: 'h2', text: '构建与运行' },
        {
          type: 'code',
          lang: 'bash',
          title: '生产启动',
          code: `npm run build
EMDASH_SITE_URL=https://example.com node ./dist/server/entry.mjs`,
        },
        { type: 'h2', text: '生产数据服务' },
        {
          type: 'table',
          headers: ['需求', '推荐适配器', '说明'],
          rows: [
            ['单个 Node.js 进程与持久磁盘', 'SQLite', '最简单；数据库目录必须可写，并保留 -wal 与 -shm 文件'],
            ['多个 Node.js 进程共享数据库', 'PostgreSQL', '需要 `pg` 驱动与正确的角色权限，不支持 FTS5 全文检索'],
            ['远程 SQLite 兼容数据库', 'libSQL', '使用 `TURSO_AUTH_TOKEN` 进行远程认证'],
            ['媒体独立于服务器磁盘', 'S3 兼容存储', '支持 AWS S3、R2 的 S3 API 与 MinIO，可使用签名上传'],
            ['单机媒体存储', '本地文件系统', '需要持久卷，不提供签名上传'],
          ],
        },
        {
          type: 'note',
          text: 'standalone 入口不会自动读取 `.env`，需要在托管平台的环境变量中提供 `EMDASH_ENCRYPTION_KEY`、`EMDASH_SITE_URL`、`DATABASE_PATH` 等值，或者用 `node --env-file=.env ./dist/server/entry.mjs` 启动。反向代理必须转发协同编辑房间路径的 WebSocket 升级请求。',
          tone: 'warn',
          title: '运行时环境',
        },
      ],
    },
    {
      slug: 'deployment/updating',
      title: '更新 EmDash',
      description: '把现有站点升级到新的 EmDash 版本，从阅读发布说明、生成更新计划到部署后验证。',
      blocks: [
        {
          type: 'p',
          text: '更新器会处理项目中所有直接依赖 `emdash` 和 `@emdash-cms/*` 的包。`emdash` 与 `@emdash-cms/cloudflare` 同时发布并共享版本号，必须一起升级，否则 npm 会以 `ERESOLVE` 报错，pnpm 与 Yarn 会给出 peer dependency 警告。',
        },
        { type: 'h2', text: '版本兼容' },
        {
          type: 'ul',
          items: [
            'patch 版本只包含向后兼容的修复和小改进。',
            'minor 版本包含向后兼容的新功能。',
            'major 版本可能要求修改现有项目，发布说明会标明受影响项目和所需操作。',
            '插件包如 `@emdash-cms/plugin-forms` 有独立版本号，并声明所需的最低 `emdash` 版本。',
          ],
        },
        { type: 'h2', text: '生成并应用更新' },
        {
          type: 'code',
          lang: 'bash',
          title: '在项目目录执行',
          code: `# 只查看计划，不修改文件
npx upgrade-emdash@latest --dry-run

# 应用依赖与 agent skills 更新
npx upgrade-emdash@latest`,
        },
        { type: 'h2', text: '完成升级工单' },
        {
          type: 'ul',
          items: [
            '打开 `.emdash/UPGRADE.md`，核对过滤后的变更、新增核心迁移和项目自己的构建与迁移命令。',
            '如果工单列出新增迁移，或 `emdash migrate --status` 显示更早的待执行迁移，先创建可验证的恢复点。',
            '运行项目构建，然后在本地启动并打开 `/_emdash/admin`，确认首个请求能应用待执行迁移。',
            '部署方式与普通变更相同：Cloudflare 使用 `pnpm wrangler deploy`，Node.js 用新构建重启服务进程。',
          ],
        },
        {
          type: 'note',
          text: '更新器不会覆盖模板文件。布局、组件、样式和 `astro.config.mjs` 属于站点自身，后续模板变更只影响新站点；要采纳某项改动，需要与上游 `templates` 目录中的当前版本对比后手动复制。',
          tone: 'info',
          title: '模板文件不随更新变化',
        },
      ],
    },
    {
      slug: 'deployment/core-migrations',
      title: '核心数据库迁移',
      description: '把 EmDash 内部表结构和内容表标准列的迁移作为可串行的部署步骤执行，并在部署后校验。',
      blocks: [
        {
          type: 'p',
          text: '核心迁移只更新 EmDash 自己的表和内容表的标准列，不会创建、删除或重命名你的集合与字段。迁移只向前推进，中断的远程命令可能留下不明确的结果，正确做法是用 `emdash migrate --status` 检查同一个数据库，而不是猜测整体成功或整体失败。',
        },
        { type: 'h2', text: '构建、迁移、部署与检查' },
        {
          type: 'code',
          lang: 'bash',
          title: '标准发布流程',
          code: `pnpm build
pnpm emdash migrate --status
pnpm emdash migrate
pnpm wrangler deploy
pnpm emdash migrate --check`,
        },
        { type: 'h2', text: '明确选择数据库目标' },
        {
          type: 'table',
          headers: ['适配器', '清单目标', '默认凭证变量', '常用覆盖参数'],
          rows: [
            ['SQLite', '数据库路径或 file: URL', '无', '--database <path>'],
            ['libSQL', '公开 URL', 'TURSO_AUTH_TOKEN', '配置 migrationAuthTokenEnv'],
            ['PostgreSQL', '连接变量名', 'DATABASE_URL', '--database-url-env <name>'],
            ['Cloudflare D1', 'Wrangler 绑定名', 'CLOUDFLARE_API_TOKEN', '--d1、--account-id、--wrangler-config、--wrangler-env'],
            ['Hyperdrive', '主绑定与源站变量名', '绑定对应的直连源站变量', '配置 migrationConnectionStringEnv'],
          ],
        },
        { type: 'h2', text: '先创建 D1 再迁移' },
        {
          type: 'code',
          lang: 'bash',
          title: '显式指定生产 D1',
          code: `pnpm wrangler d1 create my-site-production
export CLOUDFLARE_ACCOUNT_ID="..."
export CLOUDFLARE_API_TOKEN="..."
pnpm emdash migrate --status --wrangler-config wrangler.jsonc --wrangler-env production
pnpm emdash migrate --wrangler-config wrangler.jsonc --wrangler-env production`,
        },
        {
          type: 'note',
          text: '构建会生成 `.emdash/migrations.json`，记录版本、迁移集合、locale 配置和执行器，应加入 `.gitignore` 并与应用产物一起保留。D1 迁移锁在迁移期间持有，第二个任务最多等待 10 秒；同一账号与数据库应一次只运行一个迁移任务。',
          tone: 'warn',
          title: '清单与迁移锁',
        },
      ],
    },
    {
      slug: 'deployment/schema-evolution',
      title: '演进已部署站点',
      description: '在不混淆代码部署、首次 seed 和核心迁移的前提下，修改线上站点的集合、字段和分类法，并同步 seed 基线。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash 把集合、字段和分类法存储在数据库中，与内容放在一起。上线后修改这些结构应通过管理面板或直接对运行中实例执行 schema 命令；改 seed 文件再部署不会改动已有数据库。',
        },
        { type: 'h2', text: '四类工作流' },
        {
          type: 'table',
          headers: ['工作流', '改变什么', '执行方式'],
          rows: [
            ['内容编辑', '条目、媒体、设置', '管理面板或内容 API'],
            ['代码部署', '模板、配置、EmDash 版本', '部署命令，可能同时迁移 EmDash 管理的表'],
            ['首次初始化', '从空数据库建立全部结构', '核心迁移、seed 与安装向导，首次启动时自动执行'],
            ['schema 演进', '集合、字段、分类法', '管理面板或对线上站点执行 `emdash schema`'],
          ],
        },
        { type: 'h2', text: '在管理面板修改' },
        {
          type: 'code',
          lang: 'bash',
          title: '重新生成模板类型',
          code: `npx emdash types --url https://example.com`,
        },
        { type: 'h2', text: '用 CLI 演进 schema' },
        {
          type: 'code',
          lang: 'bash',
          title: '对线上站点操作',
          code: `npx emdash login --url https://example.com
npx emdash schema add-field posts subtitle --type string --label "Subtitle" --url https://example.com
npx emdash schema remove-field posts legacy_field --url https://example.com
npx emdash schema create projects --label Projects --url https://example.com`,
        },
        {
          type: 'note',
          text: '删除字段会同时删除列和值，JSON 导出无法恢复，必须先做数据库原始备份。演进完成后用 `emdash export-seed` 把线上模型导出到 `.emdash/seed.json`，与依赖新 schema 的代码一起提交，保证新环境用正确基线初始化。结构变更应遵循先加后用的顺序，删除时先发布不再读取该字段的代码。',
          tone: 'warn',
          title: '破坏性变更与 seed 同步',
        },
      ],
    },
    {
      slug: 'deployment/database',
      title: '数据库选项',
      description: '为每次部署选择一个数据库适配器，保存内容模型、条目、用户、设置和插件数据。',
      blocks: [
        {
          type: 'p',
          text: '媒体二进制不放在数据库里，应交给单独的存储后端。内置全文检索只适用于提供 FTS5 的 SQLite 系列数据库，包括 SQLite、D1 和 libSQL；PostgreSQL 以及通过 Hyperdrive 访问的 PostgreSQL 不支持全文检索。',
        },
        { type: 'h2', text: '选项对比' },
        {
          type: 'table',
          headers: ['数据库', '适用场景', '运行环境'],
          rows: [
            ['SQLite', '单个 Node.js 进程并拥有持久磁盘', 'Node.js 或本地开发'],
            ['D1', '站点运行在 Cloudflare Workers，使用 Cloudflare SQL', 'Cloudflare Workers'],
            ['Hyperdrive', '站点运行在 Workers，但必须复用已有 PostgreSQL', 'Cloudflare Workers'],
            ['PostgreSQL', '多个 Node.js 进程共享一个数据库', 'Node.js'],
            ['libSQL', 'Node.js 部署需要远程 SQLite 兼容数据库', 'Node.js'],
          ],
        },
        { type: 'h2', text: 'SQLite' },
        {
          type: 'code',
          lang: 'js',
          title: 'astro.config.mjs',
          code: `import { sqlite } from "emdash/db";

export default defineConfig({
  integrations: [
    emdash({
      database: sqlite({ url: "file:./data/emdash.db" }),
    }),
  ],
});`,
        },
        { type: 'h2', text: 'D1 与 Hyperdrive' },
        {
          type: 'code',
          lang: 'js',
          title: 'Cloudflare 数据适配器',
          code: `import { d1, hyperdrive } from "@emdash-cms/cloudflare";

const d1Database = d1({ binding: "DB", session: "auto", coalesce: true });
const pgDatabase = hyperdrive({ binding: "HYPERDRIVE" });`,
        },
        {
          type: 'note',
          text: 'SQLite 使用 WAL 模式，运行时会生成 `-wal` 和 `-shm` 文件，数据库目录必须可写，且不能放在 NFS 或 SMB 等网络文件系统上。备份应使用 SQLite 的备份命令，不要只复制主数据库文件。D1 的 `session` 选项只控制客户端会话；读复制还需要在 D1 数据库上启用，且不要与 `global_fetch_strictly_public` 同时使用。',
          tone: 'warn',
          title: 'SQLite 与 D1 注意点',
        },
      ],
    },
    {
      slug: 'deployment/storage',
      title: '存储选项',
      description: '为上传的媒体选择一个存储适配器；数据库备份只包含媒体元数据，文件本身必须单独备份。',
      blocks: [
        {
          type: 'p',
          text: 'Cloudflare Workers 使用 R2 绑定时不需要访问密钥，绑定本身提供运行时访问。Node.js 站点可以使用 S3 兼容存储获得签名上传能力，或者在只有单个可写持久卷时使用本地文件系统。',
        },
        { type: 'h2', text: '选项对比' },
        {
          type: 'table',
          headers: ['存储', '适用场景', '签名上传'],
          rows: [
            ['R2 绑定', '站点运行在 Cloudflare Workers', '不支持'],
            ['S3', 'Node.js 站点使用 AWS S3、R2 的 S3 API、MinIO 或兼容服务', '支持'],
            ['本地文件系统', 'Node.js 站点拥有单个可写持久卷', '不支持'],
          ],
        },
        { type: 'h2', text: 'R2 绑定' },
        {
          type: 'code',
          lang: 'js',
          title: 'astro.config.mjs',
          code: `import emdash from "emdash/astro";
import { r2 } from "@emdash-cms/cloudflare";

export default defineConfig({
  integrations: [
    emdash({
      storage: r2({
        binding: "MEDIA",
        publicUrl: "https://media.example.com",
      }),
    }),
  ],
});`,
        },
        { type: 'h2', text: 'S3 兼容存储' },
        {
          type: 'code',
          lang: 'js',
          title: 'S3 适配器',
          code: `import emdash, { s3 } from "emdash/astro";

export default defineConfig({
  integrations: [
    emdash({
      storage: s3({
        endpoint: process.env.S3_ENDPOINT,
        bucket: process.env.S3_BUCKET,
        accessKeyId: process.env.S3_ACCESS_KEY_ID,
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
        region: process.env.S3_REGION ?? "auto",
        publicUrl: process.env.S3_PUBLIC_URL,
      }),
    }),
  ],
});`,
        },
        {
          type: 'note',
          text: '使用 S3 适配器前需要安装 `@aws-sdk/client-s3` 与 `@aws-sdk/s3-request-presigner`。本地文件系统使用 `local({ directory, baseUrl })`，目录必须在持久卷上。R2 绑定不支持签名上传；需要浏览器直传时改用带 R2 凭证的 S3 适配器。',
          tone: 'info',
          title: '依赖与限制',
        },
      ],
    },
    {
      slug: 'deployment/object-cache',
      title: '对象缓存',
      description: '把选定的查询结果跨请求缓存到 Cloudflare KV 或进程内存，减少公开流量造成的数据库读取。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash 每次渲染内部已经会去重相同读取，对象缓存进一步把查询结果保留到后续请求。数据库仍是唯一事实来源：缓存读取失败会回退到数据库，内容写入会使对应命名空间失效。对象缓存默认关闭，需要给 `emdash()` 添加 `objectCache` 适配器才会启用。',
        },
        { type: 'h2', text: '后端对比' },
        {
          type: 'table',
          headers: ['后端', '适用场景', '跨 isolate 共享'],
          rows: [
            ['KV', 'Cloudflare Workers', '是'],
            ['Memory', 'Node.js 与本地开发', '否，按进程隔离'],
          ],
        },
        { type: 'h2', text: 'Cloudflare KV' },
        {
          type: 'code',
          lang: 'js',
          title: 'astro.config.mjs',
          code: `import { d1, r2, kvCache } from "@emdash-cms/cloudflare";

emdash({
  database: d1({ binding: "DB" }),
  storage: r2({ binding: "MEDIA" }),
  objectCache: kvCache({ binding: "CACHE", defaultTtl: 3600 }),
});`,
        },
        { type: 'h2', text: 'Node.js 内存' },
        {
          type: 'code',
          lang: 'js',
          title: 'astro.config.mjs',
          code: `import emdash, { memoryCache } from "emdash/astro";
import { sqlite } from "emdash/db";

emdash({
  database: sqlite({ url: "file:./data.db" }),
  objectCache: memoryCache({ maxEntries: 1000 }),
});`,
        },
        {
          type: 'note',
          text: '对象缓存覆盖内容查询、站点设置、导航菜单、小工具区域和分类法词条，不处理管理 API、媒体文件或完整 HTML 响应。在管理面板或 REST API 中创建、更新、发布、删除条目会自动失效对应缓存；在后台任务中直接写小工具表时，需要调用 `invalidateWidgetObjectCache()`。KV 的 `defaultTtl` 最低为 60 秒。',
          tone: 'info',
          title: '缓存范围与失效',
        },
      ],
    },
    {
      slug: 'deployment/route-caching',
      title: '路由缓存',
      description: '用 Astro 路由缓存保存按需页面的渲染结果，并由 EmDash 在内容变化时按标签失效对应页面。',
      blocks: [
        {
          type: 'p',
          text: '路由缓存命中时会跳过渲染，适合匿名访客较多的公开页面。EmDash 为页面渲染的内容提供缓存标签，并在内容变化时使这些标签失效；对象缓存仍会渲染每个页面，因此两者解决的问题不同。',
        },
        { type: 'h2', text: '选择缓存提供方' },
        {
          type: 'table',
          headers: ['部署环境', '提供方', '导入来源'],
          rows: [
            ['Node.js', 'memoryCache()', 'astro/config'],
            ['Cloudflare', 'cacheCloudflare()', '@astrojs/cloudflare/cache'],
          ],
        },
        { type: 'h2', text: '配置 routeRules' },
        {
          type: 'code',
          lang: 'js',
          title: 'astro.config.mjs',
          code: `import { cacheCloudflare } from "@astrojs/cloudflare/cache";

export default defineConfig({
  cache: {
    provider: cacheCloudflare(),
  },
  routeRules: {
    "/": { maxAge: 86400, swr: 604800, tags: ["posts", "pages", "all"] },
    "/blog": { maxAge: 86400, swr: 604800, tags: ["posts", "all"] },
    "/blog/[slug]": { maxAge: 86400, swr: 604800, tags: ["posts", "all"] },
    "/sitemap.xml": { maxAge: 86400, swr: 604800, tags: ["posts", "pages", "all"] },
  },
});`,
        },
        { type: 'h2', text: '标签与失效' },
        {
          type: 'ul',
          items: [
            '`tags` 必须使用集合名，EmDash 内置失效只匹配集合名、条目 id 和 `emdash:*` 页面框架标签。',
            '发布、取消发布、删除或从回收站恢复条目时，会失效该条目的集合与 id 标签。',
            '保存站点设置、菜单、分类法或小工具区域时，会失效对应的 `emdash:settings`、`emdash:menu:{name}` 等标签。',
            '在页面中把查询返回的 `cacheHint` 传给 `Astro.cache.set()`，可让页面精确响应条目和引用变化。',
            '`maxAge` 决定缓存最长保留时间，`swr` 允许在后台重新验证时继续提供旧响应；`all` 可作为人工清空全部页面的应急标签。',
          ],
        },
        {
          type: 'note',
          text: '`astro dev` 从不缓存，路由缓存必须在生产构建上测试。缓存提供方本身存在差异：Cloudflare 命中时不会运行 Worker，且清理有速率限制；`memoryCache()` 只存在于单个 Node.js 进程内。',
          tone: 'info',
          title: '开发与生产差异',
        },
      ],
    },
    {
      slug: 'deployment/plugin-sandbox',
      title: '插件沙箱',
      description: '在 Cloudflare Workers 或 Node.js 上运行沙箱插件，并了解各自的绑定、资源限制和失败模式。',
      blocks: [
        {
          type: 'p',
          text: '沙箱插件除了插件声明外还需要平台运行器。市场安装和注册表安装的插件始终使用沙箱，`sandboxed: []` 中的插件也是如此；`plugins: []` 中的原生插件在 EmDash 服务进程内运行，不具备沙箱隔离。没有配置运行器时，沙箱插件不会加载，安装会返回 `SANDBOX_NOT_AVAILABLE`。',
        },
        { type: 'h2', text: '平台差异' },
        {
          type: 'table',
          headers: ['项目', 'Cloudflare Workers', 'Node.js'],
          rows: [
            ['sandboxRunner', '`sandbox()` 来自 @emdash-cms/cloudflare', '"@emdash-cms/sandbox-workerd/sandbox"'],
            ['前置条件', 'Workers Paid 计划、`worker_loaders` 绑定、Worker 导出 `PluginBridge`', '安装 `workerd` 包'],
            ['数据库访问', '直接使用 `DB` D1 绑定，与配置的适配器无关', '使用站点配置的数据库'],
            ['强制限制', 'CPU 时间、子请求数、墙钟时间', '墙钟时间'],
          ],
        },
        { type: 'h2', text: 'Cloudflare Dynamic Worker' },
        {
          type: 'code',
          lang: 'jsonc',
          title: 'wrangler.jsonc',
          code: `{
  "worker_loaders": [
    { "binding": "LOADER" }
  ]
}`,
        },
        { type: 'h2', text: 'Node.js workerd' },
        {
          type: 'code',
          lang: 'bash',
          title: '安装沙箱运行器',
          code: `npm install @emdash-cms/sandbox-workerd workerd`,
        },
        {
          type: 'note',
          text: '每个 Cloudflare 插件都作为 Dynamic Worker 通过 Worker Loader 创建；Node.js 则由服务器启动 `workerd` 子进程，并在其中以 service 形式运行插件。默认限制为 50ms CPU、30 个子请求、128MB 内存和 30 秒墙钟时间，其中 Node.js 只强制墙钟时间。Docker 多阶段构建应在与运行阶段相同的平台上安装依赖，以获取正确的 `workerd` 二进制。',
          tone: 'warn',
          title: '资源限制',
        },
      ],
    },
    {
      slug: 'deployment/secrets',
      title: '密钥与密钥管理',
      description: '明确哪些值放在运行时环境、哪些由 EmDash 自动生成并存入数据库，以及轮换或丢失后的影响。',
      blocks: [
        {
          type: 'p',
          text: 'Node.js 应把运行时密钥放在托管平台的 secret manager 中，让它们进入 `process.env`；Cloudflare 使用 `wrangler secret put`。不要把密钥写进 `astro.config.mjs`、`wrangler.jsonc` 或 `import.meta.env`，Vite 可能把构建期值嵌入服务端产物。',
        },
        { type: 'h2', text: '密钥清单' },
        {
          type: 'table',
          headers: ['密钥', '来源', '存放位置', '丢失影响'],
          rows: [
            ['EMDASH_ENCRYPTION_KEY', '运维人员用 `emdash secrets generate` 生成', '仅环境或 Worker secret', '插件密文设置无法读取，直到恢复匹配密钥'],
            ['EMDASH_PREVIEW_SECRET', '自动生成，可用环境变量覆盖', 'options 表 emdash:preview_secret', '已发出的预览链接失效，新链接不受影响'],
            ['EMDASH_IP_SALT', '自动生成，可用环境变量覆盖', 'options 表 emdash:ip_salt', '历史评论限流连续性重置'],
            ['EMDASH_AUTH_SECRET', '旧的 IP salt 兼容来源', '环境', '设置后可作为 IP salt 来源，EMDASH_IP_SALT 优先'],
            ['CLOUDFLARE_API_TOKEN', 'Cloudflare 控制台', 'CI 或运行时环境', 'D1 迁移与部署失败'],
            ['DATABASE_URL / TURSO_AUTH_TOKEN', '数据库服务商', '运行时环境', 'PostgreSQL 或 libSQL 连接失败'],
            ['EMDASH_OAUTH_*_CLIENT_SECRET', 'Google、GitHub 或 Microsoft 控制台', '环境', '对应登录方式不可用'],
          ],
        },
        { type: 'h2', text: '生成加密密钥' },
        {
          type: 'code',
          lang: 'bash',
          title: '生成并写入运行时',
          code: `npx emdash secrets generate
# 输出形如 emdash_enc_v1_<43 个 base64url 字符>

# Cloudflare
wrangler secret put EMDASH_ENCRYPTION_KEY`,
        },
        { type: 'h2', text: '自动生成与覆盖' },
        {
          type: 'ul',
          items: [
            '预览签名密钥与评论 IP salt 首次使用时自动生成，并原子地写入 `options` 表，因此跨请求和部署保持稳定。',
            '环境变量优先于数据库中的值；设置 `EMDASH_PREVIEW_SECRET` 或 `EMDASH_IP_SALT` 可在多个进程间共享同一份值。',
            '会话使用 Astro session store，Cloudflare 上是 KV，Node.js 上是文件系统；cookie 只携带不透明会话 ID。',
            'API token 只保存 SHA-256 哈希，明文仅在创建时显示一次，撤销后重新创建即可轮换。',
          ],
        },
        {
          type: 'note',
          text: '数据库备份不包含 `EMDASH_ENCRYPTION_KEY`。轮换时把新密钥放在前面、旧密钥保留在逗号之后，例如 `EMDASH_ENCRYPTION_KEY=新值,旧值`，让 EmDash 用首个密钥加密新写入，并按存储的 `kid` 指纹选择旧密钥读取；重新保存所有插件密钥后，再移除旧值并验证。',
          tone: 'warn',
          title: '轮换与备份',
        },
      ],
    },
  ],
}
