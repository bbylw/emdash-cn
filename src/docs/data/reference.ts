import type { DocGroup } from '../types'

export const conceptGroup: DocGroup = {
  label: '核心概念',
  sections: [
    {
      slug: 'concepts/architecture',
      title: '架构',
      description: 'Astro 站点、EmDash 运行时、管理面板与数据存储如何组成一个整体。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash 运行在 Astro 应用内部，公开页面与管理面板共用同一套运行时、数据库和媒体存储。它们属于同一个部署应用，而不是一个前端加一个独立 CMS 服务。页面通过 EmDash 运行时读取内容，管理面板通过运行时写入内容与媒体。',
        },
        {
          type: 'table',
          headers: ['组成部分', '职责', '连接方式'],
          rows: [
            ['管理面板', '保存条目与媒体', '把变更发送给 EmDash 运行时'],
            ['Astro 页面与组件', '为公开站点查询条目', '通过 EmDash 运行时读取内容'],
            ['EmDash 运行时', '应用内容模型、发布规则、查询、插件与 API 行为', '读写数据库与媒体存储'],
            ['SQL 数据库', '存储内容模型、条目、用户、设置等记录', '由 EmDash 运行时使用'],
            ['媒体存储', '保存上传的文件', '由 EmDash 运行时使用'],
          ],
        },
        { type: 'h2', text: 'Astro 侧的配置' },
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
        { type: 'h2', text: '页面如何查询内容' },
        {
          type: 'code',
          lang: 'ts',
          title: 'src/live.config.ts 与页面查询',
          code: `import { defineLiveCollection } from "astro:content";
import { emdashLoader } from "emdash/runtime";

export const collections = {
  _emdash: defineLiveCollection({ loader: emdashLoader() }),
};

// 页面中
import { getEmDashCollection } from "emdash";

const { entries: posts, error } = await getEmDashCollection("posts");
if (error) throw error;`,
        },
        {
          type: 'ul',
          items: [
            '管理面板、API 路由和实时内容都需要在请求时提供，因此站点要启用 server 输出并为部署平台配置适配器。',
            'React 与 EmDash 都要注册到 integrations 数组；只安装了 @astrojs/react 却漏掉 react() 时，管理页会一直停在 Loading EmDash... 状态。',
            '服务端渲染的页面在每次请求时执行查询，受所配置缓存的影响。',
            '预渲染页面在构建时执行查询，构建完成后的编辑不会出现，除非再次构建。',
            '管理员在后台创建集合与字段时，EmDash 会同步修改数据库结构，后续条目和查询立即使用新模型。',
            'seed 文件与生成的 TypeScript 声明描述的是同一个模型，不会创建平行副本。',
          ],
        },
        {
          type: 'note',
          tone: 'info',
          title: '提示',
          text: '原生插件拥有与宿主应用相同的访问权限；标准格式插件可以在配置了 sandboxRunner 并授予能力后运行在隔离运行时中。站点构建者通常不需要阅读请求顺序、数据库表和迁移实现等内部细节。',
        },
      ],
    },
    {
      slug: 'concepts/collections',
      title: '集合',
      description: '选择集合行为与字段类型，并理解后续改动对已存内容的影响。',
      blocks: [
        {
          type: 'p',
          text: '集合定义一种内容，以及编辑者创建该内容时使用的表单；字段定义每个条目可以包含的值。例如 Products 集合可以有标题、价格、描述、商品图片，以及指向 Brand 条目的引用。管理员在 Content Types 中维护集合，seed 文件也可以用配置描述同一组设置。',
        },
        { type: 'h2', text: '集合标识与行为' },
        {
          type: 'ul',
          items: [
            'slug 是查询、API、seed 和数据库中的稳定标识；创建后管理面板不提供重命名，必须以小写字母开头，只含小写字母、数字和下划线，最长 63 个字符。',
            'Routable 要求条目发布前有公开 slug，URL 模式中的每个占位符必须独占路径段，/{year}/{month}/{slug}.html 有效，/{year}{month}/{slug} 和 /{slug}-{id} 会被拒绝。',
            'Drafts、Revisions、Preview、Search、SEO 与 Edit locking 分别控制草稿、历史快照、签名预览、全文搜索、SEO 字段与单编辑者锁定。',
            'Scheduling 默认开启；需要在 supports 中加入 no-scheduling 才能禁止编辑者新建或修改排期，该标记没有对应的复选框。',
            'Comments 可以按集合启用，并配置审核与自动关闭；Icon 使用 Phosphor 图标名，Group 会把集合放进可折叠的侧栏文件夹。',
          ],
        },
        { type: 'h2', text: '17 种字段类型' },
        {
          type: 'table',
          headers: ['内容需求', '字段类型', '编辑者看到的内容'],
          rows: [
            ['短文本或长文本', 'string、text、slug、url', '文本输入框、文本域与 URL 值'],
            ['数字', 'number、integer', '小数或整数输入'],
            ['状态与时间', 'boolean、datetime', '开关或日期时间选择器'],
            ['固定选项', 'select、multiSelect', '一个或多个预设选项'],
            ['富文本或结构化数据', 'portableText、json、repeater、blocks', '富文本、JSON、重复分组或有序区块'],
            ['媒体', 'image、file', '从媒体库选择的项目'],
            ['关系', 'reference', '从另一集合选择的条目'],
          ],
        },
        {
          type: 'code',
          lang: 'ts',
          title: '按 slug 查询集合',
          code: `import { getEmDashCollection } from "emdash";

const { entries: posts } = await getEmDashCollection("posts");`,
        },
        {
          type: 'note',
          tone: 'warn',
          title: '破坏性变更',
          text: '删除字段会删除数据库列并移除每个条目的该值；删除集合会删除内容表及其中全部条目。管理面板不允许改变已有字段的类型；schema API 仅允许 string、text、slug 之间就地互转。其他类型变更、required 或 unique 变化、可翻译字段改为不可翻译，都需要内容迁移。生产环境操作前先备份数据。',
        },
      ],
    },
    {
      slug: 'concepts/content-model',
      title: '内容模型',
      description: '集合、字段、条目、生成的类型与 seed 文件如何共同描述站点内容。',
      blocks: [
        {
          type: 'p',
          text: '内容模型描述站点存储的信息，由集合与字段组成。数据库保存这份模型，管理面板据此生成编辑表单。集合是内容种类，字段是其中一项信息，条目则是集合里一条已保存的记录。除自定义字段外，EmDash 还管理每个条目都需要的 ID、公开 slug、发布状态、作者、创建与更新时间、locale 和修订引用。',
        },
        {
          type: 'ul',
          items: [
            '删除条目只会设置删除时间并移入回收站，管理员可以恢复，直到有人永久删除；这与删除字段或集合不同。',
            'seed 文件用 JSON 描述初始模型，模板在安装时用它创建集合和其他站点数据，团队也可以把它纳入版本控制并应用到另一环境。',
            '管理面板与 seed 修改的是目标数据库中的同一份模型，不会产生两套并行结构。',
            '集合与字段的 slug 是稳定标识，创建后不提供重命名。',
          ],
        },
        { type: 'h2', text: '用一个 seed 片段描述模型' },
        {
          type: 'code',
          lang: 'json',
          title: 'seed/seed.json（节选）',
          code: `{
  "version": "1",
  "collections": [
    {
      "slug": "posts",
      "label": "Posts",
      "labelSingular": "Post",
      "fields": [
        { "slug": "title", "label": "Title", "type": "string", "required": true },
        { "slug": "excerpt", "label": "Excerpt", "type": "text" },
        { "slug": "content", "label": "Content", "type": "portableText" },
        { "slug": "featured_image", "label": "Featured Image", "type": "image" }
      ]
    }
  ]
}`,
        },
        { type: 'h2', text: '生成的 TypeScript 声明' },
        {
          type: 'p',
          text: 'Astro 集成会在本地开发时生成 emdash-env.d.ts，并在 schema 变化后刷新，使 getEmDashCollection() 与 getEmDashEntry() 能推断集合字段。远程工作流可以运行 CLI 从所选站点写出 .emdash/types.ts；该文件是生成产物，应修改内容模型而不是直接编辑声明。',
        },
        {
          type: 'code',
          lang: 'bash',
          title: '生成远程 schema 类型',
          code: `npx emdash types`,
        },
        {
          type: 'note',
          tone: 'warn',
          title: '类型不等于迁移',
          text: '添加集合只是为后续条目留出位置；添加可选字段会给每个条目增加该字段，但已有条目在编辑者或迁移写入值之前没有值。生成类型帮助代码匹配当前 schema，却不会迁移已存内容，模型变更与内容迁移始终是两项独立操作。',
        },
      ],
    },
    {
      slug: 'concepts/admin-panel',
      title: '后台面板',
      description: '编辑者、管理员与开发者如何使用 EmDash 管理面板。',
      blocks: [
        {
          type: 'p',
          text: '管理面板是 EmDash 站点自带的编辑界面，由 Astro 应用在 /_emdash/admin/ 提供，与公开页面共用数据库、媒体存储、内容模型和插件。首次访问新站点的管理路由会打开安装向导；完成安装后，登录用户的权限决定其可以使用哪些内容与管理工具。',
        },
        {
          type: 'table',
          headers: ['区域', '用途'],
          rows: [
            ['Dashboard', '展示站点与插件小组件的起始视图'],
            ['集合名称，例如 Posts', '列出、创建、编辑、发布条目并移入回收站'],
            ['集合分组', '存放共享 group 的集合，以及只属于该分组集合的分类法'],
            ['Media', '上传、搜索、检查、替换与删除文件'],
            ['Taxonomies 与 Bylines', '组织内容并管理署名作者'],
            ['Menus 与 Widget Areas', '管理导航和由站点渲染的编辑区域'],
            ['Content Types', '创建集合与字段并修改其设置'],
            ['Settings', '配置站点、认证、备份、站点迁移、邮件与搜索等服务'],
          ],
        },
        { type: 'h2', text: '内容编辑器' },
        {
          type: 'ul',
          items: [
            '表单由所选集合生成：短文本变成输入框，portableText 变成富文本编辑器，媒体字段打开媒体选择器，reference 字段用于选择另一条条目。',
            'Save 保存草稿，Publish 或 Publish changes 才让该版本进入公开查询；Scheduling 记录草稿或待发布变更应在何时公开。',
            '富文本编辑器支持标题、列表、引用、代码、链接、图片和已注册的自定义区块；无法显示的导入区块会被保留，而不会在下次保存时被删除。',
            '启用协同编辑时多人可同时编辑带修订的条目；单编辑者模式下，打开条目会持有编辑锁，其他写入会被拒绝，过期保存同样会被拒绝而不是覆盖。',
          ],
        },
        { type: 'h2', text: '角色与权限' },
        {
          type: 'ul',
          items: [
            '内置五种角色：Subscriber、Contributor、Author、Editor、Admin，权限随角色级别递增，但内容与媒体操作仍受所有权影响。',
            'Author 可以编辑并发布自己的条目，Editor 可以对任意条目执行相同操作，并管理分类法、菜单、署名、小组件与区块。',
            'Admin 可以修改内容模型、用户、插件、重定向、备份与设置，导出或导入整个站点，并永久删除回收站内容。',
            '服务器会逐项检查权限，隐藏导航项并不是安全边界。',
          ],
        },
        {
          type: 'code',
          lang: 'js',
          title: 'astro.config.mjs 中的 React 集成',
          code: `import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [react()],
});`,
        },
        {
          type: 'note',
          tone: 'info',
          title: '插件界面',
          text: '插件可以添加仪表盘小组件、设置区、编辑控件或完整管理页面。插件页面挂载在该插件自己的管理路由下，不能替换核心管理界面；受保护的操作仍需在服务端检查权限。媒体上传在适配器支持签名上传时会先由浏览器直传存储，再向 EmDash 确认完成。',
        },
      ],
    },
  ],
}

export const referenceGroup: DocGroup = {
  label: '参考',
  sections: [
    {
      slug: 'reference/configuration',
      title: '配置',
      description: 'EmDash 集成选项、数据库与存储适配器、环境变量和生成文件的完整参考。',
      blocks: [
        {
          type: 'p',
          text: '主要配置位于 astro.config.mjs，src/live.config.ts 负责注册内容加载器，部署相关值也可以来自环境变量。emdash() 在 Astro 加载配置时会检查各选项类型，类型错误会让 astro dev、astro build 或 astro sync 停止；无法识别的顶层选项会被忽略并给出警告。',
        },
        {
          type: 'code',
          lang: 'js',
          title: 'astro.config.mjs',
          code: `import { defineConfig } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

export default defineConfig({
  integrations: [
    emdash({
      database: sqlite({ url: "file:./data.db" }),
      storage: local({
        directory: "./uploads",
        baseUrl: "/_emdash/api/media/file",
      }),
      plugins: [],
    }),
  ],
});`,
        },
        { type: 'h2', text: '常用集成选项' },
        {
          type: 'table',
          headers: ['选项', '作用'],
          rows: [
            ['database', '必填，选择 sqlite、libsql、postgres 或 Cloudflare 专用适配器'],
            ['storage', '媒体存储；省略时使用 ./.emdash/uploads 并通过媒体端点提供文件'],
            ['siteUrl', '公开浏览器源，含协议、主机和可选端口，不能带路径；也决定邮件链接与 passkey 校验'],
            ['mcp', '是否启用 /_emdash/api/mcp，默认启用且要求 Bearer token'],
            ['coEditing', '是否允许多人同时编辑，默认 false，需要修订支持与对应宿主能力'],
            ['admin', '替换管理面板品牌、限制管理语言并隐藏内置导航项'],
            ['maxUploadSize', '媒体上传上限，单位为字节，默认 50 MB；也限制 MCP 请求、WordPress 媒体下载和 Node 远程图片优化'],
            ['generator', '是否由 `<EmDashHead>` 输出 `generator` 元标签，默认 true；设为 false 可移除'],
            ['notFoundLog', '是否把 404 请求记入重定向页面的 404 日志，默认 true'],
            ['trustedProxyHeaders', '自托管反向代理时信任的客户端 IP 头；Cloudflare 自动读取 `CF-Connecting-IP`'],
          ],
        },
        { type: 'h2', text: '适配器与运行时' },
        {
          type: 'code',
          lang: 'js',
          title: '常见适配器导入',
          code: `import emdash, { local, s3 } from "emdash/astro";
import { sqlite, libsql, postgres } from "emdash/db";
import { r2, d1, sandbox } from "@emdash-cms/cloudflare";

// 数据库
database: postgres({ connectionString: process.env.DATABASE_URL });

// 对象存储
storage: s3();

// 沙箱运行器
sandboxRunner: sandbox();`,
        },
        {
          type: 'ul',
          items: [
            'migrations.runtime 支持 auto、check、manual；auto 会检查并应用待执行迁移，check 在有已知待执行迁移时返回 503，manual 不做运行时迁移查询。',
            'EMDASH_SITE_URL 与 SITE_URL 依次作为 siteUrl 的回退；EMDASH_DATABASE_URL 可覆盖数据库地址。',
            'EMDASH_ENCRYPTION_KEY 用于加密插件密钥，永远不会存入数据库；可用 npx emdash secrets generate 生成。',
            'EMDASH_PREVIEW_SECRET 与 EMDASH_IP_SALT 未设置时，EmDash 会生成并保存每个站点的稳定值。',
            'OAuth / MCP 发现文档、OAuth 回调、登录重定向、设备登录链接和 passkey 注册域名使用 `siteUrl` 或其环境变量，否则使用请求到达的地址；**Site URL** 设置和安装时记录的来源不会改变它们。',
            'Cloudflare 上环境变量可在 `cloudflare.config.ts` 的 `worker.env` 中用 `bindings.text(...)` 声明（14 使用 `wrangler.jsonc` 的 `vars`）。',
            '`maxUploadSize` 在直传、媒体替换和存储提供方上传路径上覆盖整个 multipart 请求体，再加 64 KB 表单字段与分隔帧开销；超限时停止读取。MCP 端点可携带一个按 `maxUploadSize` base64 编码的文件再加 10 MiB（默认 50 MB 时约 77 MiB）；超出限制的 WordPress 附件或 Node 远程图片不会被导入或转换。',
            '`trustedProxyHeaders` 自托管时才需要设置；Cloudflare 自动读取边缘设置的 `CF-Connecting-IP` 并优先于信任头。若请求没有该头且未明确信任 `x-forwarded-for`，认证限流会跳过，公开评论共享一个限流桶，所有访客算作同一个评论反应投票者。',
            '配置 `toolbar: "client"` 且启用 Astro `security.csp` 时，EmDash 自动注册工具栏脚本与样式哈希，以及客户端模式的引导脚本哈希；若 CSP 在 Astro 外管理，需手动允许这些内联块的哈希。',
          ],
        },
        {
          type: 'note',
          tone: 'warn',
          title: '反向代理与站点源',
          text: '在 TLS 终止的反向代理后，Astro.url 可能返回内部地址，导致 passkey、CSRF 源匹配、OAuth 重定向、站点地图和结构化数据异常。设置 siteUrl 可以一次性修正这些问题。只应在自己控制反向代理时配置 trustedProxyHeaders，否则转发头可能被伪造并绕过限流。',
        },
      ],
    },
    {
      slug: 'reference/cli',
      title: 'CLI 命令',
      description: '用于数据库初始化、类型生成、内容编辑、schema 管理、媒体和站点导入导出的命令行接口。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash CLI 随 emdash 包提供，可通过 npx emdash 运行，二进制别名是 em。连接运行中实例的命令按以下顺序解析认证：--token 参数、EMDASH_TOKEN 环境变量、~/.config/emdash/auth.json 中由 emdash login 保存的凭据，最后是 localhost 的开发绕过。',
        },
        { type: 'h2', text: '主要命令' },
        {
          type: 'table',
          headers: ['命令', '用途'],
          rows: [
            ['emdash init', '根据 package.json 模板元数据初始化本地 SQLite 数据库'],
            ['emdash doctor', '检查连接、迁移、集合、表、用户，以及 Cloudflare（cloudflare.config.ts）或 Wrangler 配置中的定时任务'],
            ['emdash seed', '校验或把 JSON seed 应用到本地 SQLite 数据库'],
            ['emdash migrate', '检查或应用 Astro 构建产出的核心迁移集合'],
            ['emdash types', '从运行中的实例生成 TypeScript 类型'],
            ['emdash content', '列出、读取、创建、更新、发布、排期与恢复内容'],
            ['emdash schema', '管理集合与字段'],
            ['emdash media', '列出、上传、读取、删除媒体并修复使用索引'],
            ['emdash site', '导出或导入完整站点包'],
            ['emdash cache invalidate', '手动失效已缓存页面与对象缓存命名空间'],
            ['emdash import wordpress', '把 WXR 导出转换为磁盘上的 JSON 文件'],
            ['emdash export-seed', '把数据库 schema 与内容导出为 seed 文件'],
            ['emdash secrets', '生成并检查插件密钥加密所用的密钥'],
          ],
        },
        {
          type: 'code',
          lang: 'bash',
          title: '常见用法',
          code: `# 读取条目并记下 _rev
npx emdash content get posts 01ABC123

# 使用 _rev 执行受保护更新
npx emdash content update posts 01ABC123 \\
  --rev MToyMDI2LTAyLTE0... \\
  --data '{"title": "Updated"}'

# 从远程实例生成类型
npx emdash types --url https://example.com`,
        },
        { type: 'h2', text: '认证、输出与生成文件' },
        {
          type: 'ul',
          items: [
            'whoami、content、schema、media、search、taxonomy、menu、cache 和 site 等命令支持 --url、--token 和可重复的 --header。',
            '命令只在重定向仍位于同一来源（协议、主机、端口相同）时跟随，不会把 token 或 `--header` 值发给其他来源；若实例 URL 被重定向到别处（如 http 到 https），命令会失败，需用最终 URL 重新执行 `emdash login`。',
            '`emdash doctor` 可用 `--cloudflare-mode` 指定检查 `cloudflare.config.ts` 的模式（默认 `production`）；`emdash migrate` 新增 `--cloudflare-config` 与 `--cloudflare-mode`。',
            '`emdash cache invalidate` 支持 `--entry`、`--locale`、`--path`、`--tag`、`--all` 与 `--json`，需要 `settings:manage`（带 `--entry` 时还需 `content:read`）。',
            '`emdash export-seed` 省略 `--database` 时先找工作目录的 `data.db`，否则在 `.cloudflare/state` 或 `.wrangler/state` 的本地 D1 中寻找唯一的数据库；多个候选会列出并停止。Portable Text 与画廊中的图片也会按已知媒体 ID 导出为 `$media` 引用。',
            '在交互终端中结果会格式化显示；支持 --json 的命令在指定该标志或输出被管道接走时写出原始 JSON。',
            'emdash-env.d.ts 由 Astro 集成在本地开发时自动生成并刷新，不需要运行 emdash types。',
            '.emdash/types.ts 由 emdash types 写出，适用于远程 schema、自定义输出路径或本地开发服务器未运行的情况。',
            'emdash migrate 额外使用退出码 2、3、4 和 130 表示待执行迁移、未知记录、确认缺失和中断。',
          ],
        },
        {
          type: 'note',
          tone: 'info',
          title: '本地绕过',
          text: '本地开发绕过要求安装已完成；在 passkey 模式下还要求已有用户。安装完成前它不会创建账号或会话，而是返回 409 SETUP_REQUIRED。可以在 astro dev 下访问 /_emdash/api/setup/dev-bypass?content=0 显式跳过向导，该操作会应用 schema 和结构，但不添加示例条目、署名或分类法术语。',
        },
      ],
    },
    {
      slug: 'reference/content-lifecycle',
      title: '内容生命周期',
      description: '内容状态转换、修订、权限、冲突重试与钩子的统一约定。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash 把条目的已发布版本与未发布修改分开保存。管理面板、REST API、CLI 和 MCP 工具遵循同一套生命周期规则。条目状态可以是 draft、scheduled 或 published；已发布条目还可以同时拥有草稿和未来排期，访客在排期草稿发布前继续看到线上修订。回收站与状态分离，回收站条目不参与普通内容读取。',
        },
        { type: 'h2', text: '状态转换' },
        {
          type: 'table',
          headers: ['操作', '结果', '修订影响'],
          rows: [
            ['Save changes', '状态不变', '带修订的集合替换草稿修订，线上修订保持公开'],
            ['Publish', '变为 published', '把草稿修订提升为线上并清除草稿指针'],
            ['Unpublish', '变为 draft', '清除线上指针，保留已有草稿或从线上修订创建草稿'],
            ['Schedule', '草稿变为 scheduled，已发布条目保持 published', '不改变修订，设置未来时间'],
            ['Discard draft', '状态不变', '清除草稿指针，线上修订不变'],
            ['Move to Trash', '进入回收站并从普通读取中排除', '保留修订、publishedAt 与 scheduledAt'],
            ['Restore from Trash', '变为 draft', '清除线上指针，保留草稿指针'],
            ['Restore a revision', '状态不变', '用所选修订的副本替换草稿，线上修订不变'],
          ],
        },
        { type: 'h2', text: '权限与写保护' },
        {
          type: 'ul',
          items: [
            '保存需要 content:edit_own 或 content:edit_any；所有者保存自己的草稿还需要 content:edit_own_drafts。',
            '发布、取消发布与排期需要 content:publish_own 或 content:publish_any；发布时设置 publishedAt 需要 content:publish_any。',
            '移入回收站需要 content:delete_own 或 content:delete_any，永久删除需要 content:delete_permanent。',
            'REST 的 _rev 是可选乐观并发条件，MCP 对相同操作要求必填，代理必须先读取才能修改；过期令牌返回 CONFLICT。',
            '条目锁生效时，管理面板、REST 与 MCP 的写入返回 ENTRY_LOCKED，除非获授权使用锁覆盖。',
          ],
        },
        {
          type: 'code',
          lang: 'http',
          title: '先读取再写入',
          code: `GET /_emdash/api/content/articles/01JARTICLE0000000000000000
Authorization: Bearer $EMDASH_TOKEN

PUT /_emdash/api/content/articles/01JARTICLE0000000000000000
Authorization: Bearer $EMDASH_TOKEN
Content-Type: application/json

{
  "_rev": "MToyMDI2LTAyLTE0...",
  "title": "Updated title"
}`,
        },
        {
          type: 'p',
          text: '每次读取或写入后都应保存返回的 _rev，供下一次受保护操作使用。连接在收到响应前中断时，错误并不一定代表状态没有变化；重试生命周期操作前先重新读取条目，也能避免覆盖另一位编辑者已完成的工作。恢复修订会把内容与审计修订一起提交，任一写入失败都会保留请求前的内容与修订历史。',
        },
        {
          type: 'note',
          tone: 'warn',
          title: '排期发布失败',
          text: '排期到点发布时会运行发布钩子。若 content:beforePublish 拒绝该次尝试，EmDash 会清除排期并运行 content:afterUnschedule；发布本身以 VALIDATION_ERROR 或 SLUG_CONFLICT 拒绝时也做同样处理。其他失败会保留排期，等待下一次调度。',
        },
        {
          type: 'note',
          tone: 'info',
          title: '单独修改 slug',
          text: '在启用修订的集合中，只修改 `slug` 的保存会把更改暂存到草稿，需发布草稿才会移动线上 URL 并创建重定向；REST 保存响应的 `item.slug` 仍是线上 slug，冲突的 slug 在发布时才会被拒绝。REST 将 `slug` 设为 `null` 也是暂存移除：不可路由集合发布时清除 slug，可路由集合因需要 slug 而拒绝。只修改 slug 的 REST 或 MCP 保存会在所有集合中运行 `content:beforeSave`，传入空的 `content` 字段补丁，钩子不会收到提交的 slug；发布策略由 `content:beforePublish` 负责。',
        },
      ],
    },
    {
      slug: 'reference/api',
      title: 'API 参考',
      description: 'Astro 页面、布局与组件读取和呈现 EmDash 内容所用的站点模板 API。',
      blocks: [
        {
          type: 'p',
          text: '站点模板 API 覆盖 Astro 页面、布局和组件读取并呈现 EmDash 站点所需的公开函数。查询函数遵循 Astro Live Content Collections 模式，返回 { entries, error } 或 { entry, error }，便于优雅处理错误；查询失败不会直接抛出，只有辅助函数在输入非法或数据库操作失败时才可能抛出。',
        },
        {
          type: 'code',
          lang: 'astro',
          title: 'src/pages/posts/[slug].astro',
          code: `---
import { decodeSlug, getEmDashEntry } from "emdash";

const slug = decodeSlug(Astro.params.slug);
const { entry: post, error } = slug
  ? await getEmDashEntry("posts", slug)
  : { entry: null };

if (error) throw error;
if (!post) return Astro.rewrite("/404");
---

<article>
  <h1>{post.data.title}</h1>
</article>`,
        },
        { type: 'h2', text: '集合查询选项' },
        {
          type: 'table',
          headers: ['选项', '说明'],
          rows: [
            ['status', 'draft、published 或 archived'],
            ['limit 与 cursor', '键集分页，cursor 传入上一页的 nextCursor'],
            ['limit 与 offset', '偏移分页，与 cursor 互斥'],
            ['where', '按内容字段、分类法或 byline 过滤，支持范围对象'],
            ['orderBy', '按字段指定 asc 或 desc'],
            ['locale', '限定语言'],
          ],
        },
        { type: 'h2', text: '常用辅助函数' },
        {
          type: 'ul',
          items: [
            'getEmDashCollection() 读取集合列表，getEmDashEntry() 按 slug 或 ID 读取单条；预览 token 有效时自动返回草稿内容。',
            'getTranslations() 按集合 slug 与数据库 ID 读取同一条目的全部译文；resolveEmDashPath() 用可路由集合的 URL 模式解析公开路径。',
            'decodeSlug() 在查询前解码动态路由参数，slugify() 把文本转换为小写连字符 slug。',
            'sanitizeHref() 与 isSafeHref() 只接受 http、https、mailto、tel、站内相对路径和片段，拒绝可执行脚本的协议。',
            'generatePreviewToken()、verifyPreviewToken()、getPreviewUrl() 与 isPreviewRequest() 用于自定义预览路由。',
            'getSeoMeta() 解析 SEO 面板值与模板回退，getComments() 与 getCommentCount() 读取已批准评论。',
          ],
        },
        {
          type: 'code',
          lang: 'ts',
          title: '过滤、排序与分页',
          code: `import { getEmDashCollection } from "emdash";

const { entries, hasMore, error } = await getEmDashCollection("posts", {
  status: "published",
  where: { category: "news" },
  orderBy: { published_at: "desc" },
  limit: 20,
  offset: 0,
});

if (error) throw error;`,
        },
        {
          type: 'note',
          tone: 'info',
          title: '预览与错误',
          text: '预览状态通过请求上下文传递，getEmDashEntry() 的 isPreview 为 true 时表示正在提供草稿。条目不存在不算操作错误：entry 为 null 且 error 未设置；真正的查询错误放在 error 中。getEditMeta() 可读取 Portable Text 值上不可枚举的可视化编辑元数据。',
        },
      ],
    },
    {
      slug: 'reference/field-types',
      title: '字段类型',
      description: 'EmDash 全部 17 种字段类型、校验选项、通用属性与保留 slug。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash 用 17 种字段类型定义内容 schema，每种类型映射到 SQLite 列类型并提供相应的管理界面。类型不仅决定编辑控件，也决定 EmDash 如何存储、校验该值，以及生成的 TypeScript 声明如何描述它。',
        },
        {
          type: 'table',
          headers: ['类型', 'SQLite 列', '说明'],
          rows: [
            ['string', 'TEXT', '短文本输入'],
            ['text', 'TEXT', '多行文本'],
            ['url', 'TEXT', 'URL 值'],
            ['number', 'REAL', '小数'],
            ['integer', 'INTEGER', '整数'],
            ['boolean', 'INTEGER', '真或假'],
            ['datetime', 'TEXT', '日期与时间'],
            ['select', 'TEXT', '从选项中选择一个'],
            ['multiSelect', 'JSON', '选择多个选项'],
            ['portableText', 'JSON', '富文本内容'],
            ['image', 'TEXT', '图片引用'],
            ['file', 'TEXT', '文件引用'],
            ['reference', '无', '链接到另一集合的条目'],
            ['json', 'JSON', '任意 JSON 数据'],
            ['slug', 'TEXT', 'URL 安全标识'],
            ['repeater', 'JSON', '重复字段组'],
            ['blocks', 'JSON', '带类型的页面组合'],
          ],
        },
        { type: 'h2', text: '字段定义示例' },
        {
          type: 'code',
          lang: 'ts',
          title: '带校验的字段',
          code: `{
  slug: "price",
  label: "Price",
  type: "number",
  required: true,
  validation: {
    min: 0,
    max: 999999.99,
  },
}`,
        },
        {
          type: 'table',
          headers: ['属性', '说明'],
          rows: [
            ['slug、label、type', '必填的标识、显示名与字段类型'],
            ['required、unique', '要求有值、要求集合内唯一'],
            ['searchable', '把文本加入集合的全文搜索索引'],
            ['indexed', '为支持的标量字段建立索引，用于排序或过滤'],
            ['translatable', '是否按 locale 分别存储，默认 true'],
            ['defaultValue', '新条目的初始值'],
            ['validation', '长度、范围、正则、选项、文件类型等类型专属规则'],
            ['widget、options、sortOrder', '控件覆盖、控件配置与后台显示顺序'],
          ],
        },
        { type: 'h2', text: '校验、索引与引用' },
        {
          type: 'ul',
          items: [
            'string、text 支持 minLength、maxLength 与 pattern；number、integer 支持 min 与 max。',
            'url 只接受绝对 http/https、mailto、tel、站内相对路径或片段，拒绝 javascript:、data:、协议相对地址和控制字符。',
            'indexed 只适用于 string、url、number、integer、boolean、datetime、select、reference 与 slug；富文本、JSON、重复组和多选值不能使用这种索引。',
            'reference 字段本身不建列，链接保存在 _emdash_content_references 中，并按条目的翻译组共享；读取时链接条目出现在 references 而不是 data 中。',
            'json 字段没有校验，应只用于确实动态的数据；repeater 与 blocks 用 JSON 存储结构化的重复内容。',
            '`portableText` 字段支持 `options.darkVariant`，为富文本中的图片提供深色变体插槽（保存在图片节点的 `darkVariant` 中）。',
            '`image` 与 `file` 的 `allowedMimeTypes` 现在接受以 `/` 结尾的家族条目（如 `image/` 接受所有图片类型）；图片的列表同样校验其深色变体。',
            'repeater 的 `image` 子字段支持 `validation.allowedMimeTypes`（含家族条目，校验图片及其深色变体）以及放在子字段本身的 `darkVariant: true`（保存在 `row.logo.darkVariant`）；给其他类型的子字段设置 `darkVariant` 会被拒绝。',
          ],
        },
        {
          type: 'note',
          tone: 'warn',
          title: '保留 slug',
          text: 'id、slug、status、author_id、primary_byline_id、created_at、updated_at、published_at、scheduled_at、deleted_at、version、live_revision_id、draft_revision_id、terms、bylines 和 byline 都是保留字段名，不能用于自定义字段。管理员不能修改已有字段的类型；删除字段会移除该列及所有条目的值。',
        },
      ],
    },
    {
      slug: 'reference/hooks',
      title: '钩子参考',
      description: '插件在内容、媒体、邮件、评论、页面与插件生命周期中使用的钩子。',
      blocks: [
        {
          type: 'p',
          text: '钩子让插件在内容、媒体、邮件、评论和页面生命周期的特定节点拦截或修改 EmDash 行为。大多数钩子可以有多个提供者；email:deliver 与 comment:moderate 属于 exclusive 钩子，只能有一个插件成为活动提供者。',
        },
        {
          type: 'note',
          tone: 'info',
          title: '能力、载荷与返回值',
          text: '注册钩子需要对应能力：`content:beforeSave` 需 `content:write`；`content:afterSave`、删除与状态钩子需 `content:read`；`content:beforePublish`、`beforeSchedule`、`beforeUnpublish` 需 `hooks.content-policy:register`；媒体钩子需 `media:write`/`media:read`；邮件事件需 `hooks.email-events:register`；评论钩子需 `users:read`；署名钩子需 `bylines:read`；`page:fragments` 需 `hooks.page-fragments:register`；`cron`、`page:metadata` 与插件生命周期钩子无需能力。缺少能力就不会收到该钩子。处理函数只会收到本页列出的字段，原生与沙箱插件收到相同事件；条目中的 `byline`/`bylines` 需要 `bylines:read`。返回 `undefined` 或 `null` 表示不修改（例外：`comment:moderate` 必须返回决定；`content:beforePublish`、`beforeSchedule`、`beforeUnpublish` 只接受 `undefined`，`null` 无效）。不接受的属性会被忽略（开发模式记录警告）；`content:beforeDelete`、`email:beforeSend`、`comment:beforeCreate` 忽略类型错误的值，`page:metadata` 与 `page:fragments` 丢弃错误类型的贡献；其他钩子的错误类型返回值会使钩子失败，由 `errorPolicy` 决定是否继续。',
        },
        {
          type: 'table',
          headers: ['分类', '钩子'],
          rows: [
            ['内容', 'content:beforeSave、content:afterSave、content:beforeDelete、content:afterDelete、content:beforePublish、content:afterPublish、content:beforeSchedule、content:afterSchedule、content:beforeUnpublish、content:afterUnpublish、content:afterRestore、content:afterUnschedule'],
            ['媒体', 'media:beforeUpload、media:afterUpload'],
            ['插件生命周期', 'plugin:install、plugin:activate、plugin:deactivate、plugin:uninstall'],
            ['定时任务', 'cron'],
            ['邮件', 'email:beforeSend、email:deliver、email:afterSend'],
            ['评论', 'comment:beforeCreate、comment:moderate、comment:afterCreate、comment:afterModerate'],
            ['署名', 'byline:afterSave、byline:afterDelete'],
            ['页面', 'page:metadata、page:fragments'],
          ],
        },
        { type: 'h2', text: '处理函数示例' },
        {
          type: 'code',
          lang: 'ts',
          title: 'content:beforeSave',
          code: `import { definePlugin } from "emdash";

export default definePlugin({
  id: "my-plugin",
  version: "1.0.0",
  capabilities: ["content:write"],
  hooks: {
    "content:beforeSave": async (event, ctx) => {
      const { content } = event;

      if (typeof content.title === "string") {
        content.title = content.title.trim();
      }

      return content;
    },
  },
});`,
        },
        { type: 'h2', text: '钩子配置' },
        {
          type: 'table',
          headers: ['选项', '默认值', '说明'],
          rows: [
            ['priority', '100', '执行顺序，数值越小越早'],
            ['timeout', '5000', '最长执行时间，单位毫秒'],
            ['dependencies', '[]', '必须先运行的插件 ID'],
            ['errorPolicy', 'abort', 'continue 表示记录错误后继续'],
            ['exclusive', 'false', '是否只允许一个活动提供者'],
          ],
        },
        {
          type: 'p',
          text: '所有钩子都会收到插件上下文，其中包含 plugin、storage、kv、log 和 site，并按能力提供 content、media、http、users、cron 与 email。上下文 API 受插件能力约束，所需能力必须在插件定义中声明。',
        },
        {
          type: 'note',
          tone: 'info',
          title: '错误与执行顺序',
          text: 'errorPolicy 为 abort 时会停止执行并在适用时回滚事务，为 continue 时记录错误并继续下一个钩子。钩子先按 priority 升序执行，带 dependencies 的插件排在其依赖之后；相同 priority 内的顺序是确定的，但不作额外保证。沙箱钩子拒绝保存时返回带 SAVE_REJECTED 与 1 到 500 字符纯文本 reason 的结果信封。',
      },
      {
        type: 'ul',
        items: [
          '`ActorInfo` 包含 `id`、数字 `role` 与可选的 `source`（`api`、`mcp` 或 `visual-editor`）；`source` 即使对已认证的 API 操作也可能缺失，用户归属请用 `actor.id`。',
          '`content:beforeSave` 可返回字符串 `slug` 修改条目 slug；`status`、`authorId`、时间戳等其他非字段键会被忽略。要发布条目，请调用 `ctx.content.publish()`（需 `content:publish`）。',
          '`content:beforeDelete` 与 `content:afterDelete` 的事件包含 `permanent`；已认证删除带 `actor`（含 `source`），内部删除省略。沙箱插件的 `ctx.content.delete()` 会运行 `content:beforeDelete`（可被阻止），但不运行 `content:afterDelete`。',
          '`content:afterPublish`、`afterUnpublish`、`afterRestore`、`afterSchedule`、`afterUnschedule` 的事件带可选 `actor`；已认证状态变更包含，内部与系统状态变更省略。`content:afterPublish` 等事件中的条目 `byline`/`bylines` 需要 `bylines:read`。',
          '`media:afterUpload` 的事件带可选 `actor`；没有 `media:bytes:read` 时 `media.url` 是认证资源 URL `/_emdash/api/media/asset/{id}/{filename}`，有此能力时是宿主存储的 URL。',
          '`page:metadata` 与 `page:fragments` 的 `page` 新增 `preview: boolean`，草稿预览时为 `true`；`url` 保留查询字符串，但 EmDash 自己的凭据参数只保留名字并清除值。',
          '`EmDashHead` 渲染的 `generator` 标签不属于插件贡献，插件自己的 `generator` 标签会与其同时渲染。公共页面钩子组件建议从 `emdash/ui/hooks` 导入。',
        ],
        },
      ],
    },
    {
      slug: 'reference/rest-api',
      title: 'REST API',
      description: 'EmDash 的公开 HTTP 契约、认证规则、响应包络与端点清单。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash 在 /_emdash/api/ 下提供受支持的 REST API。生成的 OpenAPI 3.1 文档包含请求参数、请求体、响应 schema、状态码与客户端生成信息，并与 API 使用的 Zod schema 保持一致，同时反映配置的最大媒体上传大小。',
        },
        {
          type: 'code',
          lang: 'http',
          title: '读取 OpenAPI 文档',
          code: `GET /_emdash/api/openapi.json
Authorization: Bearer $EMDASH_TOKEN`,
        },
        { type: 'h2', text: '端点分组' },
        {
          type: 'table',
          headers: ['分组', '基础路径', '说明'],
          rows: [
            ['Content', '/_emdash/api/content/{collection}', '条目的列出、创建、读取、更新、删除、发布、排期、锁定与译文'],
            ['Media', '/_emdash/api/media', '媒体、文件夹、使用情况、替换与签名上传'],
            ['Schema', '/_emdash/api/schema', '集合、字段与区块类型'],
            ['Comments', '/_emdash/api/comments 与 /_emdash/api/admin/comments', '公开评论提交与后台审核'],
            ['Taxonomies', '/_emdash/api/taxonomies', '分类法定义、术语与排序'],
            ['Menus 与 Widgets', '/_emdash/api/menus 与 /_emdash/api/widget-areas', '导航菜单、小组件区域与小组件'],
            ['Settings 与 Search', '/_emdash/api/settings 与 /_emdash/api/search', '站点设置与全文搜索'],
            ['Cache', 'POST /_emdash/api/settings/cache/invalidate', '手动失效已缓存页面与对象缓存，需要管理员或 `settings:manage`（条目目标还需 `content:read`）'],
            ['Transfer', '/_emdash/api/admin/transfer', '站点导出、导入、计划、回执与审批'],
          ],
        },
        { type: 'h2', text: '认证与授权' },
        {
          type: 'ul',
          items: [
            '大多数操作接受 EmDash 会话 cookie 或 Bearer token；个人访问令牌与 OAuth 访问令牌放在 Authorization 头中。',
            'Bearer token 同时受其作用域和关联用户角色限制；会话请求直接使用用户角色。',
            'GET 与 POST /_emdash/api/comments/{collection}/{contentId} 是公开操作，前者返回已批准评论，后者提交待审核评论。',
            '使用会话 cookie 的状态变更请求必须携带 X-EmDash-Request: 1；Bearer 请求不需要该头。',
          ],
        },
        {
          type: 'code',
          lang: 'json',
          title: '成功与错误',
          code: `{
  "success": true,
  "data": { "items": [] }
}

{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Content item not found"
  }
}`,
        },
        {
          type: 'note',
          tone: 'warn',
          title: '公开契约边界',
          text: 'OpenAPI 文档是受支持 REST API 的边界。源码树中存在但未出现在 OpenAPI 中的路由，不属于面向外部客户端的受支持操作，包括备份、署名管理、关系遍历、插件管理、安装、导入和认证路由。常见状态码包括 400 输入无效、401 凭据缺失、403 权限不足、404 资源不存在、409 状态冲突、413 上传过大、422 插件拒绝保存和 500 内部失败。',
        },
        {
          type: 'note',
          tone: 'info',
          title: '媒体用量修复',
          text: '`POST /_emdash/api/admin/media-usage/repair` 执行同步批量修复；若修复被中断或大型集合无法在一次调用中完成，按媒体库指南的增量维护恢复步骤操作，用 `POST /_emdash/api/admin/media-usage/progress` 推进索引并遵守继续延迟，在依赖用量计数前先确认状态为 `ready`。',
        },
      ],
    },
    {
      slug: 'reference/mcp-server',
      title: 'MCP Server',
      description: '内置 Model Context Protocol 服务的认证、作用域、传输方式与工具清单。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash 在 /_emdash/api/mcp 提供内置 MCP 服务器，客户端可以用它读取和管理内容、署名、schema、媒体、分类法、菜单、修订与设置，并导出或导入整个站点。会话 cookie 不能用于认证该端点。',
        },
        { type: 'h2', text: '认证方式与作用域' },
        {
          type: 'table',
          headers: ['类别', '内容'],
          rows: [
            ['OAuth 2.1 Authorization Code + PKCE', '交互式 MCP 客户端，用户在浏览器批准作用域'],
            ['个人访问令牌', '长期运行的客户端或自动化，前缀为 ec_pat_，在后台创建'],
            ['OAuth 2.0 Device Authorization Grant', '命令行客户端，emdash login 使用此流程'],
            ['content:read', '读取与搜索内容、署名、分类法、术语、菜单与修订'],
            ['content:write', '创建和修改内容、署名与修订，并兼容授予分类法与菜单管理'],
            ['media:read、media:write', '读取或上传、更新、删除媒体'],
            ['schema:read、schema:write', '读取或修改集合与字段'],
            ['settings:read、settings:manage', '读取或更新站点设置'],
            ['mcp:tools、mcp:tools:<pluginId>', '调用插件暴露的 MCP 工具'],
            ['transfer:export、transfer:analyze、transfer:execute', '导出站点包、分析导入、执行导入'],
            ['admin', '调用所有核心工具，插件工具仍需对应插件作用域'],
          ],
        },
        { type: 'h2', text: '工具清单' },
        {
          type: 'ul',
          items: [
            '内容工具：content_list、content_get、content_create、content_update、content_delete、content_restore、content_publish、content_unpublish、content_schedule、content_discard_draft 等。',
            '结构与媒体工具：schema_* 管理集合、字段与区块类型；media_* 管理媒体记录、上传与使用索引修复。',
            '组织工具：taxonomy_*、menu_*、byline_* 与 revision_* 管理分类法、菜单、署名和修订。`revision_list` 接受内容 ID 或 slug，传 `locale` 可在翻译共享 slug 时指定语言；不传时优先站点默认语言，其次最小语言代码。',
            '`media_upload` 用 base64 发送字节，受配置的大小与 MIME 限制；单次 MCP 请求最多携带一个按 `maxUploadSize` base64 编码的文件再加 10 MiB，超出返回 `413` 与 JSON-RPC 错误。大文件应分多次请求无法批量上传。',
            '协作工具：editorial_thread_* 与 editorial_comment_* 管理条目上的编辑评论线程。',
            '站点工具：settings_get、settings_update 以及 site_export_*、site_import_* 等迁移工具。',
          ],
        },
        {
          type: 'code',
          lang: 'json',
          title: '一次 tools/call',
          code: `{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "content_update",
    "arguments": {
      "collection": "articles",
      "id": "01JARTICLE0000000000000000",
      "_rev": "MToyMDI2LTAyLTE0..."
    }
  }
}`,
        },
        {
          type: 'ul',
          items: [
            '服务器使用无状态 Streamable HTTP：POST /_emdash/api/mcp 接受 JSON-RPC 初始化、工具列表和工具调用，GET 与 DELETE 返回 405。',
            '响应使用 JSON-RPC 2.0；构造调用前先调用 tools/list 获取当前输入 schema 和注解。',
            '客户端从 /.well-known/oauth-protected-resource 发现受保护资源，再从授权服务器元数据读取端点、作用域、授权类型与 S256 PKCE 方法。',
            '未认证请求返回 401 和 WWW-Authenticate，其中包含 resource_metadata 地址。',
          ],
        },
        {
          type: 'note',
          tone: 'info',
          title: '错误与插件工具',
          text: '工具失败时 isError 为 true，第一个文本块以稳定错误码开头，_meta.code 重复该码；条目锁拒绝会在 _meta.details 中带上持有者信息。管理员必须为每个插件启用其 MCP 表面，启用的工具以插件前缀加双下划线加本地名出现在 tools/list 中，并需要 mcp:tools 或插件专属作用域。',
        },
      ],
    },
  ],
}

export const contributingGroup: DocGroup = {
  label: '参与贡献',
  sections: [
    {
      slug: 'contributing',
      title: '贡献指南',
      description: '搭建 EmDash 开发环境、运行检查与测试，并选择合适的贡献路径。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash 是 pnpm 管理的 monorepo。主包位于 packages/core，以 emdash 名称发布，包含 Astro 集成、REST API、数据库层、schema 管理与插件系统；React 管理界面位于 packages/admin。CONTRIBUTING.md 是前置条件、仓库结构、贡献政策、必需检查、changeset 和 PR 要求的权威来源。',
        },
        {
          type: 'code',
          lang: 'bash',
          title: '克隆、安装并启动演示',
          code: `git clone https://github.com/emdash-cms/emdash.git
cd emdash
pnpm install
pnpm build

cd demos/simple
pnpm dev`,
        },
        { type: 'h2', text: '开发流程' },
        {
          type: 'ul',
          items: [
            '修改 packages/core 时开两个终端：一个运行 pnpm dev 持续重建核心包，另一个运行演示站点。',
            '提交前在仓库根目录运行类型检查、lint 与格式化，类型检查和 lint 都必须通过。',
            '测试使用真实的内存 SQLite 数据库而不是数据库 mock，每个测试都会获得全新数据库。',
            '端到端测试使用 pnpm test:e2e，它会自行启动服务器。',
          ],
        },
        {
          type: 'code',
          lang: 'bash',
          title: '提交前检查与测试',
          code: `pnpm typecheck
pnpm lint
pnpm format
pnpm test

# 只运行核心包测试
cd packages/core && pnpm test`,
        },
        { type: 'h2', text: '贡献路径' },
        {
          type: 'ul',
          items: [
            '缺陷修复、文档、测试、翻译、杂项以及不改变行为的重构或性能改进，可以直接提交实现 PR。',
            '新功能需要先有被接受的 feature plan 或 RFC，再进入实现。',
            '文档改动还必须遵循文档风格指南；代码级模式与不变量记录在 AGENTS.md 中。',
          ],
        },
        {
          type: 'note',
          tone: 'info',
          title: '本地管理面板',
          text: '最快的本地初始化方式是访问 /_emdash/api/setup/dev-bypass?redirect=/_emdash/admin，它会运行迁移、创建开发管理员、登录并跳转到管理面板。若要测试 passkey 安装流程，则直接打开 /_emdash/admin，由安装向导创建数据库、运行迁移并提示创建管理员账号。',
        },
      ],
    },
    {
      slug: 'contributing/architecture',
      title: '架构内幕',
      description: '面向 EmDash 贡献者的数据库布局、Astro 集成、请求路径、管理应用与导入系统。',
      blocks: [
        {
          type: 'p',
          text: '本页面向在 EmDash 本身上工作的人，而不是使用 EmDash 建站的人。它解释数据库布局、Astro 集成、请求路径、管理应用、媒体流程和导入系统；站点构建者应阅读核心概念中的架构与内容模型。',
        },
        { type: 'h2', text: 'Astro 集成注入的路由' },
        {
          type: 'table',
          headers: ['路径模式', '用途'],
          rows: [
            ['/_emdash/admin/[...path]', '管理面板单页应用'],
            ['/_emdash/api/manifest', '管理清单，包含集合与插件'],
            ['/_emdash/api/content/[collection]/...', '内容条目操作'],
            ['/_emdash/api/media/...', '媒体库操作'],
            ['/_emdash/api/schema/...', 'schema 管理'],
            ['/_emdash/api/settings/...', '站点设置'],
            ['/_emdash/api/menus/... 与 /_emdash/api/taxonomies/...', '导航菜单与分类法'],
            ['/_emdash/api/plugins/[pluginId]/[...path]', '插件定义的 API 路由'],
          ],
        },
        { type: 'h2', text: '数据库优先的 schema' },
        {
          type: 'p',
          text: 'schema 定义保存在数据库中，而不是静态配置文件。_emdash_collections 每个集合一行，_emdash_fields 保存集合关联的字段；每个集合还会获得一张以 ec_ 为前缀的内容表，字段变成真实数据库列，从而支持索引、外键和数据库工具检查，而不必解码内容 JSON。',
        },
        {
          type: 'code',
          lang: 'sql',
          title: 'ec_products 内容表',
          code: `CREATE TABLE ec_products (
  id TEXT PRIMARY KEY,
  slug TEXT,
  status TEXT DEFAULT 'draft',
  author_id TEXT,
  primary_byline_id TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  published_at TEXT,
  scheduled_at TEXT,
  deleted_at TEXT,
  version INTEGER DEFAULT 1,
  live_revision_id TEXT,
  draft_revision_id TEXT,
  locale TEXT NOT NULL DEFAULT 'en',
  translation_group TEXT,

  title TEXT NOT NULL,
  price REAL,

  UNIQUE (slug, locale)
);`,
        },
        {
          type: 'ul',
          items: [
            'EmDash 使用 Kysely 在 SQLite、libSQL、Cloudflare D1 与 PostgreSQL 上执行类型化 SQL，集成通过 virtual:emdash/dialect 暴露方言工厂。',
            'emdashLoader() 实现 Astro 的 LiveLoader 接口，并注册为单个 _emdash 集合；getEmDashCollection("posts") 提供 posts 类型过滤，加载器把它映射到 ec_posts 表。',
            '内容验证根据当前字段定义生成 Zod schema；SchemaRegistry 会拒绝不支持的原地变更，而不是隐式重建表。',
            '管理应用通过 GET /_emdash/api/manifest 获取实时集合、字段、插件、分类法与认证模式，因此 schema 变化不需要重建管理应用。',
          ],
        },
        {
          type: 'note',
          tone: 'info',
          title: '签名上传',
          text: '客户端先向 POST /_emdash/api/media/upload-url 请求上传目标，EmDash 创建待处理媒体项；随后客户端上传到返回目标，最后用 POST /_emdash/api/media/:id/confirm 确认。S3 兼容适配器可以返回绕过应用请求体限制的签名 URL，R2 绑定和本地存储则返回 EmDash 流式端点。',
        },
      ],
    },
    {
      slug: 'contributing/docs-style-guide',
      title: '文档风格指南',
      description: 'EmDash 文档的写作、结构、语气与代码示例规范。',
      blocks: [
        {
          type: 'p',
          text: '文档的目标是帮助读者完成一件事，然后回到自己的项目。写作时应假设读者疲惫、赶时间、正在用第二语言阅读，或刚接触这套技术栈。贡献不需要背下全部规则，编辑与审阅者会协助；遵循这些约定能让改动更快合并。',
        },
        { type: 'h2', text: '可读性与语气' },
        {
          type: 'ul',
          items: [
            '使用短句、短段落、平实词汇和主动语态，首次出现时写出缩写与首字母缩略词的完整形式。',
            '用标题和列表拆分长段落；标题保持简短，不加冒号等结尾标点。',
            '直接陈述事实，不使用 we、us、our 这类第一人称，也不使用 I；需要时用 you 直接称呼读者。',
            '不要讲故事、不使用卖萌吉祥物或文化梗，感叹号只在确实值得鼓励或意外时使用。',
            '按读者完成任务的需要排序，而不是按功能新旧或作者最近关注的内容排序。',
            '陈述读者获得的能力，而不是只有实现者才关心的内部机制；机制细节应放在架构内幕页。',
            '不要通过贬低其他工具来定义 EmDash，也不要用否定式描述能力；直接说明 EmDash 做什么。',
            '用户页面只描述当前行为，不写 now、no longer、used to 等版本对比措辞，版本差异放在升级指南。',
          ],
        },
        { type: 'h2', text: '代码示例' },
        {
          type: 'code',
          lang: 'ts',
          title: 'src/plugin.ts',
          code: `import { definePlugin } from "emdash";

export default definePlugin({
  id: "reading-time",
  version: "1.0.0",
  capabilities: ["content:read"],
  hooks: {
    "content:afterSave": async (event, ctx) => {
      ctx.log.info("Saved", event.collection);
    },
  },
});`,
        },
        {
          type: 'ul',
          items: [
            '每个代码块前用一句完整、独立的话说明它做什么，不要用冒号结尾的片段或 bare heading 引入。',
            '使用真实可运行的代码，不要出现 foo、bar；只展示一种现实配置，而不是所有可能取值。',
            '表示文件时给代码块加 title 文件名；前后对比使用 Expressive Code 的 del 与 ins 注解，而不是原始 diff 围栏。',
            '提交前预览渲染结果，避免拼写或格式错误破坏显示。',
          ],
        },
        { type: 'h2', text: '升级与迁移指南' },
        {
          type: 'ul',
          items: [
            '开头说明如何升级、可能无需改动但出现问题时应继续阅读，并链接 changelog。',
            '每项破坏性变更单独成节，按 Changed、Renamed、Removed 或 Deprecated 分类。',
            '先用一句过去时说明旧行为，再用一句现在时说明新行为，然后给出 What should I do 的祈使动作和最小 diff。',
            '破坏性变更要给出读者必须执行的动作，而不只是陈述事实。',
            '文档站点是与 EmDash 相邻的 Astro 项目，文档改动与代码走相同的 PR 和审阅流程；每处文字改动都要等待审阅。',
          ],
        },
      ],
    },
    {
      slug: 'contributing/translating',
      title: '翻译 EmDash',
      description: '为 EmDash 管理界面贡献翻译的流程、标准与测试方法。',
      blocks: [
        {
          type: 'p',
          text: 'EmDash 管理界面使用 Lingui 提取消息、使用 Lunaria 跟踪翻译进度。所有翻译保存在 PO（gettext）文件中，每个 locale 一个文件，位于 packages/admin/src/locales/。每条记录包含 msgid 与 msgstr；空的 msgstr 表示尚未翻译，运行时会回退到英文。',
        },
        {
          type: 'code',
          lang: 'po',
          title: 'packages/admin/src/locales/de/messages.po',
          code: `#: packages/admin/src/components/LoginPage.tsx:304
msgid "Sign in with Passkey"
msgstr "Mit Passkey anmelden"`,
        },
        { type: 'h2', text: '翻译步骤' },
        {
          type: 'ul',
          items: [
            '先在翻译面板查看待处理内容，并检查已开启的 PR，避免重复劳动。',
            'Fork 仓库并创建分支，例如 git checkout -b i18n/de，然后打开目标 locale 的 messages.po。',
            '只填写 msgstr；保留 msgid、{error} 与 {email} 等插值占位符、<0> 与 </0> 等包裹交互元素的标签，以及以 #: 开头的来源引用注释。',
            '提交 PR 到 main，标题使用 i18n(de): add/update German translations 这类格式，并保持 PR 只包含 PO 文件、changeset 和新增语言所需的 locale 文件。',
          ],
        },
        { type: 'h2', text: '测试翻译' },
        {
          type: 'code',
          lang: 'bash',
          title: '编译并运行演示',
          code: `pnpm run locale:compile
pnpm build
pnpm --filter emdash-demo dev`,
        },
        {
          type: 'ul',
          items: [
            '必须在运行中的管理界面里切换 locale 检查译文；孤立看很通顺的字符串，放到实际界面中可能出现按钮截断、布局错乱或语气不当。',
            '使用伪 locale 检查遗漏：它把已包裹的字符串替换成带重音符号的相似字符，仍显示正常英文的字符串说明缺少 t 包裹或来自目录之外；该模式只在开发环境可用。',
            '在 packages/admin/src/locales/locales.ts 中添加 locale 定义，包括 code、label、enabled 与可选的 dateLocale；该文件是 Lingui、Lunaria 和管理运行时的唯一来源。',
            '运行 pnpm run locale:extract 生成空的 messages.po，再按上述步骤翻译和测试；翻译未完成时将 enabled 设为 false。',
            '译文应忠实表达英文原文，不增删或重新解释含义；同一 locale 内术语保持一致，语气直接而专业。',
            '可以使用 AI 生成初稿，但必须由流利的母语者逐条审阅并在运行中的管理界面预览，PR 中要披露 AI 使用情况；未经监督的机器翻译 PR 会被关闭。',
          ],
        },
        {
          type: 'note',
          tone: 'warn',
          title: '质量优先',
          text: '每个翻译都必须由母语者或流利使用者监督。留空未翻译比错误翻译更好：错误译文会误导用户，而英文回退只是带来一点不便。部分翻译同样欢迎，未翻译的字符串在运行时会回退到英文。',
        },
      ],
    },
  ],
}
