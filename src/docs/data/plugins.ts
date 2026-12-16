import type { DocGroup } from '../types'

export const pluginGroups: DocGroup[] = [
  {
    label: '插件',
    sections: [
      {
        slug: 'plugins/overview',
        title: '插件概览',
        description:
          '了解 EmDash 插件能做什么、沙箱插件与原生插件的区别，以及如何在站点上安装和配置插件。',
        blocks: [
          {
            type: 'p',
            text: '插件通过 EmDash 定义好的扩展面来增强站点能力。插件可以响应内容生命周期事件、保存自己的数据、向管理员暴露设置、在后台面板中增加页面，并提供 HTTP API 路由。插件不是 Astro integration，而是传给 Astro 配置中 EmDash integration 的插件描述。',
          },
          { type: 'h2', text: '插件能做什么' },
          {
            type: 'ul',
            items: [
              '响应事件：在内容保存、媒体上传、评论审核、定时任务和插件生命周期事件发生时执行代码。',
              '存储数据：把插件记录写入带索引的集合，并用每个插件独立的键值存储保存设置和状态。',
              '增加后台页面：向管理面板贡献页面和仪表盘小组件，设置表单可以自动生成。',
              '提供 API 路由：在 /_emdash/api/plugins/<id>/<route> 下暴露端点，供后台界面或外部系统调用。',
              '调用外部 API：通过声明过的允许主机列表发起 HTTP 请求。',
              '发送邮件：使用站点已配置的邮件服务发送事务性邮件。',
            ],
          },
          { type: 'h2', text: '两种插件格式' },
          {
            type: 'ul',
            items: [
              '沙箱插件运行在由 sandbox runner 管理的独立运行时中。管理员可以从插件注册表安装，站点开发者也可以在 astro.config.mjs 的 sandboxed: [] 中注册。运行时会限制插件只能使用声明过的 EmDash API，并施加平台支持的资源上限。',
              '原生插件与 Astro 站点运行在同一进程，可以直接访问运行时，能够提供 React 后台页面、Portable Text 渲染组件，并向公开页面注入 HTML。原生插件通过 astro.config.mjs 从 npm 安装，需要重新部署。',
              '除非需要 React 后台页面、Portable Text 渲染组件、页面片段或直接访问站点进程，否则应优先选择沙箱插件。',
            ],
          },
          {
            type: 'code',
            lang: 'typescript',
            title: 'astro.config.mjs',
            code: `import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import auditLog from "@emdash-cms/plugin-audit-log";

export default defineConfig({
  integrations: [
    emdash({
      plugins: [auditLog],
    }),
  ],
});`,
          },
          {
            type: 'note',
            title: '插件与 integration 的关系',
            text: 'EmDash 插件不是 Astro integration。如果某个能力同时需要两者，可以把插件发布为一个 Astro integration，并在其中同时注册 EmDash 钩子。',
          },
        ],
      },
      {
        slug: 'plugins/installing',
        title: '安装插件',
        description:
          '从 EmDash 注册表安装沙箱插件，或从 npm 注册原生插件与由配置管理的沙箱插件。',
        blocks: [
          {
            type: 'p',
            text: '管理员可以从插件注册表安装沙箱插件，也可以在 astro.config.mjs 中注册 npm 包。由配置管理的插件既可以运行在沙箱中，也可以运行在站点进程内。安装前需要确认账号权限、存储和 sandbox runner 已就绪。',
          },
          { type: 'h2', text: '准备管理员安装' },
          {
            type: 'ul',
            items: [
              '拥有 plugins:manage 权限的管理员账号。',
              '为下载的插件包配置好存储。',
              '当前平台上有可用的 sandbox runner。',
            ],
          },
          {
            type: 'code',
            lang: 'typescript',
            title: 'astro.config.mjs',
            code: `import { sandbox } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
  integrations: [
    emdash({
      sandboxRunner: sandbox(),
    }),
  ],
});`,
          },
          {
            type: 'p',
            text: 'Cloudflare runner 使用 Worker Loader 为每个插件创建一个独立的 Dynamic Worker，需要 Workers Paid 套餐以及名为 LOADER 的 worker_loaders 绑定。在 Node.js 上安装 @emdash-cms/sandbox-workerd 及其 workerd 对等依赖，runner 会在单独的 workerd 子进程中运行插件，并把 sandboxRunner 设为 "@emdash-cms/sandbox-workerd/sandbox"。沙箱插件通过 PluginBridge 访问内容、媒体、存储、网络和邮件 API，因此站点 Worker 入口需要导出该类。',
          },
          { type: 'h2', text: '从注册表安装' },
          {
            type: 'ul',
            items: [
              '打开管理面板中的 Registry。',
              '搜索插件并进入详情页。',
              '选择发布版本，检查发布者、元数据、申请的权限和验证状态。',
              '点击 Install，在同意对话框中核对已验证的版本标识和权限后确认。',
              '安装完成后插件出现在 Plugins 下，可以停用或配置。',
            ],
          },
          {
            type: 'note',
            tone: 'warn',
            title: '信任边界',
            text: '只安装来自可信发布者的代码。运行时隔离和能力检查会限制沙箱插件，但被批准的权限仍然授权了描述中的操作。例如 redirects:write 允许插件改变访客被引导到的位置。',
          },
        ],
      },
      {
        slug: 'plugins/registry',
        title: '插件注册表',
        description:
          '在 EmDash 注册表中发现、审查并安装沙箱插件，了解公开名称、验证流程与更新规则。',
        blocks: [
          {
            type: 'p',
            text: '插件注册表是沙箱插件的受支持目录。任何人都可以在 plugins.emdashcms.com 浏览已发布插件，管理员可以在管理面板的 Registry 中审查并安装。站点启用插件沙箱后，EmDash 默认使用托管注册表 https://registry.emdashcms.com。',
          },
          { type: 'h2', text: '插件公开名称' },
          {
            type: 'p',
            text: '每个注册表插件都有一个公开名称，由发布者的当前 Atmosphere 账号 handle 与包 slug 组成。例如由 example.com 发布、slug 为 my-gallery 的包显示为 @example.com/my-gallery。EmDash 在加载前会把 handle 解析为发布者稳定的账号标识。',
          },
          {
            type: 'ul',
            items: [
              'handle 无法再解析回发布者时，界面显示 INVALID HANDLE，并阻止从详情页发起新安装。',
              '已安装的插件保持当前状态，身份查询失败不会停用正在运行的站点。',
              '临时查询失败显示稳定的发布者标识和 Handle unavailable，而不是无效 handle。',
            ],
          },
          { type: 'h2', text: '启用注册表安装' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'astro.config.mjs',
            code: `import { defineConfig } from "astro/config";
import { sandbox } from "@emdash-cms/cloudflare";
import emdash from "emdash/astro";

export default defineConfig({
  integrations: [
    emdash({
      sandboxRunner: sandbox(),
    }),
  ],
});`,
          },
          {
            type: 'p',
            text: '配置 sandbox runner 后，管理面板会显示 Registry 目录。可以通过 registry 配置引用选择其他聚合器、设置注册表策略或关闭发现功能。',
          },
          {
            type: 'note',
            tone: 'warn',
            title: '安装前验证',
            text: 'EmDash 会校验下载包的校验和、名称、版本和权限；发布者要求构建来源证明时还会验证该证据。任何检查失败都会中止安装。',
          },
        ],
      },
      {
        slug: 'plugins/migrate-from-marketplace',
        title: '从 Marketplace 迁移',
        description:
          '把仍在使用 Marketplace 的站点迁移到插件注册表，同时保留已安装插件的更新与卸载能力。',
        blocks: [
          {
            type: 'p',
            text: '配置了 marketplace 选项的站点在升级后会使用注册表作为新的插件发现来源。已有的 Marketplace 插件在保留该选项期间仍可运行、更新和卸载。请先完成迁移，再从 astro.config.mjs 中移除 marketplace。',
          },
          { type: 'h2', text: '检查插件沙箱' },
          {
            type: 'code',
            lang: 'javascript',
            title: 'astro.config.mjs',
            code: `import { sandbox } from "@emdash-cms/cloudflare";

emdash({
  sandboxRunner: sandbox(),
  marketplace: "https://marketplace.emdashcms.com",
});`,
          },
          { type: 'h2', text: '审查已安装的 Marketplace 插件' },
          {
            type: 'ul',
            items: [
              '升级 EmDash，打开管理面板中的 Plugins。',
              '点击 Check for updates，对标记为 Marketplace 的插件应用必要更新。',
              '逐个判断是暂时保留、替换为注册表包，还是卸载。',
              '卸载时只有在不再需要数据的情况下才勾选 Also delete plugin storage data。',
            ],
          },
          {
            type: 'note',
            text: 'Marketplace 与注册表安装拥有彼此独立的身份、包和存储。安装注册表包不会转换 Marketplace 安装，也不会复制其数据；替换存数据的插件时请遵循发布者的迁移说明。',
          },
          { type: 'h2', text: '移除 Marketplace 配置' },
          {
            type: 'code',
            lang: 'javascript',
            title: 'astro.config.mjs',
            code: `emdash({
  sandboxRunner: sandbox(),
});`,
          },
        ],
      },
      {
        slug: 'plugins/upgrading-sites',
        title: '升级站点插件',
        description:
          '面向站点运营者：升级 emdash 与插件包时需要注意的破坏性变更，以及如何安全完成迁移。',
        blocks: [
          {
            type: 'p',
            text: '本页面向把插件安装到站点的运营者。升级后站点可能无需改动即可构建和运行；如果构建失败或插件不再加载，请逐项处理下面的破坏性变更。',
          },
          { type: 'h2', text: '升级依赖' },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm up --latest emdash @emdash-cms/plugin-audit-log @emdash-cms/plugin-webhook-notifier @emdash-cms/plugin-atproto
pnpm build`,
          },
          { type: 'h2', text: '执行模式变化与默认导出迁移' },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm emdash migrate --status
pnpm emdash migrate`,
          },
          {
            type: 'ul',
            items: [
              '先备份数据库，并停止所有会写入数据库的应用实例和插件任务。',
              '同时升级 emdash 与站点所用的 @emdash-cms/cloudflare 或 @emdash-cms/sandbox-workerd，构建但不要启动。',
              '用该构建中的 CLI 检查数据库目标并应用迁移。',
              '解决冲突的 KV 副本后，再部署或启动升级后的站点。',
            ],
          },
          {
            type: 'code',
            lang: 'javascript',
            title: 'astro.config.mjs',
            code: `import auditLog from "@emdash-cms/plugin-audit-log";

export default defineConfig({
  integrations: [
    emdash({
      plugins: [auditLog],
    }),
  ],
});`,
          },
          {
            type: 'table',
            headers: ['包', '默认导出绑定', '所在数组'],
            rows: [
              ['@emdash-cms/plugin-audit-log', 'auditLog', 'plugins'],
              ['@emdash-cms/plugin-webhook-notifier', 'webhookNotifier', 'sandboxed'],
              ['@emdash-cms/plugin-atproto', 'atproto', 'sandboxed'],
            ],
          },
        ],
      },
    ],
  },
  {
    label: '迁移',
    sections: [
      {
        slug: 'migration/from-wordpress',
        title: '从 WordPress 迁移',
        description:
          '分析 WordPress 站点、准备兼容集合、导入内容、复制媒体并重写 URL，在切换上线前完成验证。',
        blocks: [
          {
            type: 'p',
            text: '使用 EmDash 管理面板分析 WordPress 站点、准备兼容的内容集合、导入内容、复制媒体并重写 URL。EmDash 只连接公开地址，本地站点需要临时隧道。在新站点通过验证之前，请保持 WordPress 站点可访问。',
          },
          { type: 'h2', text: '开始之前' },
          {
            type: 'ul',
            items: [
              'WordPress 数据库与 wp-content/uploads 的备份。',
              '已配置存储的 EmDash 站点，用于复制媒体。',
              '拥有 import:execute 权限的 EmDash 管理员账号。',
              '完整的 WXR 导出文件，或在 WordPress 站点上安装 EmDash Exporter 插件。',
              '记录当前的固定链接结构、规范域名、重定向、菜单、启用的文章类型、分类法，以及必须保留的插件字段。',
            ],
          },
          { type: 'h2', text: '选择导入方式' },
          {
            type: 'table',
            headers: ['方式', '适用场景', '包含的数据'],
            rows: [
              [
                'WXR 上传',
                '可以从 WordPress 的导出工具生成文件',
                '导出中能表示的数据：文章、页面、自定义文章类型、分类项、菜单、可复用区块、作者和附件 URL',
              ],
              [
                'EmDash Exporter',
                '站点可控且可以安装导出插件',
                '通过认证的内容，以及支持的站点设置、SEO 字段、分类法和媒体元数据；1.2.0 及以上还包括评论、菜单、Logo 和站点图标',
              ],
            ],
          },
          { type: 'h2', text: '通过管理端导入' },
          {
            type: 'ul',
            items: [
              '在侧边栏选择 Import，打开 Import from WordPress 页面，或访问 /_emdash/admin/import/wordpress。',
              '上传 WXR 文件、粘贴导出插件生成的迁移密钥，或输入 WordPress URL。',
              '查看分析结果，为每种文章类型确认目标集合、必需字段以及与现有字段的兼容性。',
              '把 WordPress 作者映射到 EmDash 用户；未映射的来源作者可以用访客署名表示。',
              '选择是否导入菜单，导出插件路径还可以选择站点标题、标语、Logo、图标和 SEO 值。',
              '开始导入后，EmDash 会先创建缺失的兼容集合和字段，再创建条目。',
              '若发现附件，运行媒体步骤，下载源文件、写入已配置存储并重写匹配的内容 URL。',
              'WXR 上传上限为 256 MiB，配置不可更改，超出返回 `413 PAYLOAD_TOO_LARGE`；更大站点应使用 EmDash Exporter 插件。读取 WXR 约占文件大小三倍内存，Cloudflare Worker 只有 128 MB，因此在 Workers 上导出超过约 30 MB 时应使用 Exporter。',
              '每个附件不能超过 `maxUploadSize`（默认 50 MB）；超限附件停止下载并在媒体错误列表中显示“File exceeds the upload size limit”。可在 EmDash 集成选项中提高 `maxUploadSize`，部署后重新运行媒体步骤。',
            ],
          },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/pages/posts/[slug].astro',
            code: `---
import { getEmDashEntry } from "emdash";
import { PortableText } from "emdash/ui";

const { entry: post } = await getEmDashEntry("posts", Astro.params.slug);
---

<article>
  <h1>{post.data.title}</h1>
  <PortableText value={post.data.content} />
</article>`,
          },
        ],
      },
      {
        slug: 'migration/content-import',
        title: '内容导入',
        description:
          '理解 WordPress 导入的来源、转换行为、管理端 API 契约以及可重试的边界。',
        blocks: [
          {
            type: 'p',
            text: 'EmDash 通过 /_emdash/admin/import/wordpress 页面导入 WordPress 内容，既可以分析 WXR 文件，也可以连接安装了 EmDash Exporter 插件的站点。',
          },
          { type: 'h2', text: '导入来源' },
          {
            type: 'table',
            headers: ['来源 ID', '输入', '是否导入内容', '访问方式'],
            rows: [
              ['wxr', 'WordPress 导出的 .xml 文件', '是', '导出文件中存在的数据'],
              ['wordpress-plugin', '站点 URL 与导出插件凭据', '是', '导出插件端点，包括认证内容'],
              ['wordpress-rest', '公开站点 URL', '否', '仅探测和统计公开数量'],
            ],
          },
          { type: 'h2', text: '管理端导入流程' },
          {
            type: 'ul',
            items: [
              '连接：上传 WXR 文件、粘贴导出插件的迁移密钥，或输入站点 URL。',
              '分析：读取文章类型、必需字段、作者、附件和模式兼容性。',
              '审查：选择文章类型、集合映射、作者以及支持的可选项。',
              '准备：创建缺失的集合和字段；类型不兼容的既有字段会阻止该映射。',
              '导入：转换并创建内容；导出插件路径使用有界的内容、评论和收尾请求。',
              '复制媒体：把选中的 WXR 附件下载到 EmDash 存储，并重写匹配的 URL。',
            ],
          },
          { type: 'h2', text: '状态映射' },
          {
            type: 'table',
            headers: ['WordPress 状态', 'EmDash 状态'],
            rows: [
              ['publish', 'published'],
              ['draft', 'draft'],
              ['pending', 'draft'],
              ['private', 'draft'],
              ['future、trash 或其他值', 'draft'],
              ['受密码保护文章的任何状态（WXR 导入）', 'draft'],
            ],
          },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm emdash import wordpress ./export.xml --resume`,
          },
        ],
      },
      {
        slug: 'migration/porting-plugins',
        title: '移植 WordPress 插件',
        description:
          '选择 EmDash 插件格式，并映射 WordPress 的钩子、存储、路由和后台界面。',
        blocks: [
          {
            type: 'p',
            text: '移植 WordPress 插件时，先拆解它的内容行为、存储数据、HTTP 路由和用户界面，再选择能够支持这些要求的 EmDash 插件格式。',
          },
          { type: 'h2', text: '评估是否适合移植' },
          {
            type: 'ul',
            items: [
              '适合移植的是与 WordPress 核心无关的行为，例如内容校验、外部 API 调用、后台处理、自定义记录、设置或管理工具。',
              '仅用于实现 Astro 或 EmDash 已替代的 WordPress 关注点的插件不应移植，例如 PHP 页面缓存、重写规则、主题模板选择或修改 WordPress 全局变量。',
              '只定义自定义文章类型或字段、几乎没有运行时行为的插件，应改为 EmDash 集合和种子文件。',
            ],
          },
          { type: 'h2', text: '选择沙箱或原生' },
          {
            type: 'table',
            headers: ['需求', '沙箱插件', '原生插件'],
            rows: [
              ['从注册表安装', '支持', '不支持'],
              ['隔离运行时', '支持，需要配置 runner', '不支持'],
              ['钩子、路由、KV、结构化存储', '支持', '支持'],
              ['Block Kit 后台页面', '支持', '支持'],
              ['自定义 React 后台组件', '不支持', '支持'],
              ['用于公开渲染的 Astro 组件', '不支持', '支持'],
              ['原始页面片段', '不支持', '支持'],
            ],
          },
          { type: 'h2', text: '映射 WordPress 钩子' },
          {
            type: 'table',
            headers: ['WordPress', 'EmDash'],
            rows: [
              ['register_activation_hook()', 'plugin:install 或 plugin:activate'],
              ['register_uninstall_hook()', 'plugin:uninstall'],
              ['wp_insert_post_data', 'content:beforeSave'],
              ['save_post', 'content:afterSave'],
              ['before_delete_post', 'content:beforeDelete'],
              ['deleted_post', 'content:afterDelete'],
              ['wp_handle_upload_prefilter', 'media:beforeUpload'],
              ['add_attachment', 'media:afterUpload'],
            ],
          },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/plugin.ts',
            code: `import type { PluginContext } from "emdash/plugin";

export async function saveApiKey(ctx: PluginContext, newApiKey: string) {
  await ctx.settings.set("apiKey", newApiKey);
}

export async function readApiKey(ctx: PluginContext) {
  return (await ctx.settings.get<string>("apiKey")) ?? "";
}`,
          },
        ],
      },
    ],
  },
  {
    label: '插件开发',
    sections: [
      {
        slug: 'plugins/creating-plugins/choosing-a-format',
        title: '选择插件格式',
        description: '在开始写代码前，判断应该采用沙箱插件还是原生插件。',
        blocks: [
          {
            type: 'p',
            text: 'EmDash 插件只有两种格式：沙箱插件与原生插件。请在编写代码前选定格式，因为编写方式、安装路径和信任边界都不同。除非插件需要原生独有的集成，否则应选择沙箱插件。',
          },
          { type: 'h2', text: '格式对比' },
          {
            type: 'table',
            headers: ['维度', '沙箱插件', '原生插件'],
            rows: [
              ['编写形式', 'emdash-plugin.jsonc 与 src/plugin.ts', 'definePlugin() 描述符'],
              ['安装方式', '在后台注册表一键安装', 'npm install 并修改 astro.config'],
              ['运行位置', 'sandbox runner 提供的隔离运行时', '与 Astro 站点同一进程'],
              ['资源限制', '受 runner 的 CPU、子请求、挂钟时间和平台内存上限约束', '没有每插件限制'],
              ['网络访问', 'ctx.http，受声明限制', 'ctx.http 遵循声明，原生代码也可直接 fetch()'],
              ['分发方式', '注册表中的签名发布', 'npm 包'],
              ['后台界面', 'Block Kit（JSON 描述）', 'React 组件或 Block Kit'],
            ],
          },
          { type: 'h2', text: '何时选择原生' },
          {
            type: 'ul',
            items: [
              '需要自定义 React 后台页面或小组件，包括自定义 hooks、第三方组件和复杂状态。',
              '需要自定义 Portable Text 块类型，其编辑配置和 Astro 渲染组件必须在构建站点时加载。',
              '需要向公开页面注入原始 HTML、脚本或样式表；page:fragments 钩子仅限原生插件。',
            ],
          },
          { type: 'h2', text: '沙箱运行器与平台支持' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'astro.config.mjs',
            code: `import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
  integrations: [
    emdash({
      sandboxRunner: "@emdash-cms/sandbox-workerd/sandbox",
    }),
  ],
});`,
          },
          {
            type: 'note',
            tone: 'warn',
            text: '没有配置 runner，或当前平台无法使用所配置的 runner 时，sandboxed: [] 中的插件不会加载。把它们移到 plugins: [] 可以在进程内运行，但此时没有隔离、没有资源限制，应按原生插件的信任级别对待。',
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/your-first-plugin',
        title: '第一个插件',
        subgroup: '沙箱插件',
        description: '用插件 CLI 创建、注册并运行一个响应内容保存事件的沙箱插件。',
        blocks: [
          {
            type: 'p',
            text: '本教程创建一个沙箱插件，记录内容保存事件并暴露一个简单的健康检查路由。你会用插件 CLI 生成包、添加一个钩子和一个路由、把插件注册到 EmDash 站点，并确认两个处理器都执行。',
          },
          { type: 'h2', text: '生成项目并声明访问权限' },
          {
            type: 'code',
            lang: 'jsonc',
            title: 'emdash-plugin.jsonc',
            code: `{
  "$schema": "./node_modules/@emdash-cms/plugin-cli/schemas/emdash-plugin.schema.json",
  "slug": "save-log",
  "publisher": "did:plc:abc123def456",
  "license": "MIT",
  "author": { "name": "Jane Doe", "url": "https://example.com" },
  "security": { "email": "security@example.com" },
  "capabilities": ["content:read"],
  "allowedHosts": [],
  "storage": {
    "events": { "indexes": ["savedAt"] }
  }
}`,
          },
          { type: 'h2', text: '添加钩子与路由' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/plugin.ts',
            code: `import type { SandboxedPlugin } from "emdash/plugin";

const plugin: SandboxedPlugin = {
  hooks: {
    "content:afterSave": {
      handler: async (event, ctx) => {
        const savedAt = new Date().toISOString();
        const contentId = String(event.content.id);
        await ctx.storage.events.put(savedAt + ":" + contentId, {
          savedAt,
          collection: event.collection,
          contentId,
        });
        ctx.log.info("Content save recorded", { contentId });
      },
    },
  },
  routes: {
    health: {
      public: true,
      handler: async (_routeCtx, ctx) => {
        return { ok: true, plugin: ctx.plugin.id };
      },
    },
  },
};

export default plugin;`,
          },
          { type: 'h2', text: '构建、注册并运行' },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm run validate
pnpm run typecheck
pnpm run test
pnpm run build
pnpm add file:../save-log`,
          },
          {
            type: 'code',
            lang: 'javascript',
            title: 'astro.config.mjs',
            code: `import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import saveLog from "save-log";

export default defineConfig({
  integrations: [
    emdash({
      sandboxed: [saveLog],
      sandboxRunner: "@emdash-cms/sandbox-workerd/sandbox",
    }),
  ],
});`,
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/manifest',
        title: '插件清单',
        subgroup: '沙箱插件',
        description:
          'emdash-plugin.jsonc 中身份、信任契约、存储、后台界面与发布字段的完整参考。',
        blocks: [
          {
            type: 'p',
            text: '每个沙箱插件根目录都有 emdash-plugin.jsonc。它与 package.json 并列，用于标识插件、声明所需访问权限和存储，并提供注册表列表与发布信息。文件使用 JSONC，允许注释和尾随逗号；请保留 init 生成的 $schema。',
          },
          { type: 'h2', text: '身份与版本' },
          {
            type: 'table',
            headers: ['字段', '是否必需', '规则'],
            rows: [
              ['slug', '是', '小写字母开头，只能包含小写字母、数字、- 或 _，最长 64 个字符'],
              ['publisher', '是', 'Atmosphere 账号的 DID 或 handle，推荐使用 DID'],
              ['version', '有时', '不带构建元数据的 Semver 2.0；package.json 提供版本时可省略'],
            ],
          },
          { type: 'h2', text: '信任契约' },
          {
            type: 'code',
            lang: 'jsonc',
            title: 'emdash-plugin.jsonc',
            code: `"capabilities": ["content:read", "network:request"],
"allowedHosts": ["api.example.com", "*.cdn.example.com"],
"storage": {
  "events": {
    "indexes": ["savedAt", ["collection", "savedAt"]],
    "uniqueIndexes": ["eventId"]
  }
}`,
          },
          { type: 'h2', text: '后台页面与发布字段' },
          {
            type: 'table',
            headers: ['字段', '用途'],
            rows: [
              ['admin.pages', '声明后台页面路径、标签和图标；路径以 / 开头'],
              ['admin.widgets', '声明仪表盘小组件，尺寸为 full、half 或 third'],
              ['repo', '源码仓库的 HTTPS URL，自动发布需要规范的公开 GitHub 仓库'],
              ['release.requires', '以 env:emdash 或包 DID 为键的宿主版本范围'],
              ['release.artifacts', '图标、横幅和最多八张截图，路径必须位于清单目录内'],
            ],
          },
          {
            type: 'note',
            title: '发布者固定',
            text: 'CLI 在发布前会把清单 publisher 与当前会话比较，不一致时以 MANIFEST_PUBLISHER_MISMATCH 失败且没有覆盖开关。用 emdash-plugin whoami 查看会话，再用 emdash-plugin switch <did> 切换账号。',
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/cli',
        title: '插件 CLI',
        subgroup: '沙箱插件',
        description:
          '使用 emdash-plugin 创建、构建、校验、打包和发布沙箱插件，并管理发布者会话。',
        blocks: [
          {
            type: 'p',
            text: '@emdash-cms/plugin-cli 提供二进制 emdash-plugin，用于生成、构建、校验和发布沙箱插件，也管理发布者登录、包档案、注册表发现和自动发布。它使用 Atmosphere 账号作为包档案与发布的发布者身份。',
          },
          { type: 'h2', text: '安装与常用命令' },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm add -D @emdash-cms/plugin-cli
pnpm exec emdash-plugin init my-plugin
pnpm exec emdash-plugin build
pnpm exec emdash-plugin dev
pnpm exec emdash-plugin validate
pnpm exec emdash-plugin bundle
pnpm exec emdash-plugin publish`,
          },
          { type: 'h2', text: 'build 产物' },
          {
            type: 'table',
            headers: ['产物', '内容'],
            rows: [
              ['dist/plugin.mjs', '钩子和路由代码，进程内与沙箱加载器都会使用'],
              ['dist/manifest.json', '运行时清单，包含从源码读出的钩子和路由名称'],
              ['dist/index.mjs', '站点在 astro.config.mjs 中导入的描述符模块；仅当存在 package.json 时生成'],
            ],
          },
          {
            type: 'code',
            lang: 'json',
            title: 'package.json',
            code: `{
  "scripts": {
    "build": "emdash-plugin build",
    "dev": "emdash-plugin dev"
  }
}`,
          },
          { type: 'h2', text: 'bundle 与发布' },
          {
            type: 'code',
            lang: 'bash',
            code: `emdash-plugin login alice.example.com
emdash-plugin bundle
emdash-plugin publish
emdash-plugin info plugins.emdashcms.com audit-log --version 0.2.2 --watch`,
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/hooks',
        title: '钩子',
        subgroup: '沙箱插件',
        description: '在内容、媒体、生命周期和页面渲染事件发生时执行插件代码。',
        blocks: [
          {
            type: 'p',
            text: '钩子让插件响应事件。所有钩子都在插件定义时声明，运行时没有动态注册。每个处理器接收事件对象和插件上下文，返回类型由钩子名称推导。',
          },
          {
            type: 'code',
            lang: 'typescript',
            code: `async (event, ctx) => ReturnType`,
          },
          { type: 'h2', text: '常用钩子与所需能力' },
          {
            type: 'table',
            headers: ['钩子', '所需能力', '说明'],
            rows: [
              ['content:beforeSave', 'content:write', '可以替换提交的内容'],
              ['content:afterSave', 'content:read', '保存成功后执行副作用'],
              ['content:beforePublish', 'hooks.content-policy:register', '可以拒绝发布状态变化'],
              ['media:beforeUpload', 'media:write', '可以替换上传元数据或中止上传'],
              ['media:afterUpload', 'media:read', '事件暴露已存储的媒体项'],
              ['email:deliver', 'hooks.email-transport:register', '作为邮件传输提供者，exclusive'],
              ['page:fragments', 'hooks.page-fragments:register', '仅原生插件可用'],
            ],
          },
          { type: 'h2', text: '完整配置形式' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/plugin.ts',
            code: `hooks: {
  "content:afterSave": {
    priority: 100,
    timeout: 5000,
    handler: async (event, ctx) => {
      ctx.log.info("Content saved");
    },
  },
},`,
          },
          {
            type: 'p',
            text: '进程内管线按 priority 从小到大执行，相同优先级按注册顺序；dependencies 可以让某插件等待其他插件完成。隔离的 sandbox runner 按加载顺序调用沙箱插件，并使用自己的单次挂钟时间上限，因此不要让两个沙箱插件相互依赖执行顺序。',
          },
          {
            type: 'note',
            tone: 'info',
            title: '事件载荷变化',
            text: '`content:beforeSave` 返回字符串 `slug` 可以修改条目 slug；`status` 等非字段键会被忽略，发布请调用 `ctx.content.publish()`。`content:beforeDelete`、`content:afterDelete`、`content:afterPublish`、`content:afterUnpublish`、`content:afterRestore`、`content:afterSchedule`、`content:afterUnschedule` 与 `media:afterUpload` 的事件新增可选 `actor`（含 `id`、数字 `role` 与可选 `source`），已认证操作包含，内部/系统操作省略。沙箱插件的 `ctx.content.delete()` 会运行 `content:beforeDelete`，但不会运行 `content:afterDelete`。公共页面钩子组件建议从 `emdash/ui/hooks` 导入。',
          },
          {
            type: 'note',
            tone: 'warn',
            title: '缺少能力会静默跳过',
            text: '未声明的能力不是安装错误，插件仍会安装并激活，其他钩子照常运行，只有被门控的钩子被丢弃。注册日志会提示插件声明了某钩子却缺少对应能力，排查时先看服务端日志。',
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/api-routes',
        title: 'API 路由',
        subgroup: '沙箱插件',
        description: '为后台界面和外部集成暴露沙箱插件的 REST 端点。',
        blocks: [
          {
            type: 'p',
            text: '插件可以暴露 API 路由。路由挂载在 /_emdash/api/plugins/<slug>/<route-name> 下，<slug> 来自清单并由 ctx.plugin.id 暴露。沙箱路由处理器接收 (routeCtx, ctx) 两个参数，运行在沙箱运行时中。',
          },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/plugin.ts',
            code: `import type { SandboxedPlugin } from "emdash/plugin";
import { z } from "zod";

const input = z.object({ limit: z.coerce.number().int().min(1).max(100).default(50) });

const plugin: SandboxedPlugin = {
  routes: {
    status: {
      handler: async (_routeCtx, ctx) => ({ ok: true, plugin: ctx.plugin.id }),
    },
    submissions: {
      handler: async (routeCtx, ctx) => {
        const parsed = input.safeParse(routeCtx.input);
        if (!parsed.success) return { ok: false, error: { code: "VALIDATION_ERROR" } };
        const result = await ctx.storage.submissions.query({
          orderBy: { createdAt: "desc" },
          limit: parsed.data.limit,
        });
        return { ok: true, ...result };
      },
    },
  },
};

export default plugin;`,
          },
          { type: 'h2', text: '认证与 CSRF' },
          {
            type: 'ul',
            items: [
              '插件路由默认需要认证；私有路由在未声明 permission 时默认使用 plugins:manage。',
              '可以把 permission 设为更窄的 RBAC 权限，例如 content:create。',
              '使用 Cookie 认证的私有路由，包括 GET 和 HEAD，都需要 X-EmDash-Request: 1 请求头。',
              'Token 认证的请求不需要该头，但仍需 admin 作用域和路由权限。',
              '把路由标记为 public: true 可以跳过认证，但公开路由仍然阻止跨站浏览器请求，任何人都能调用。',
            ],
          },
          { type: 'h2', text: '请求体与响应' },
          {
            type: 'table',
            headers: ['配置', '行为'],
            rows: [
              ['默认', 'POST、PUT、PATCH 解析 JSON；GET、HEAD、DELETE 解析查询参数；未声明请求体的 JSON 请求最多 100 MiB，超出返回 `413 INVALID_PLUGIN_REQUEST`'],
              ['request.body', '可设为 none、json、text、bytes 或 form-data'],
              ['默认上限', '1 MiB，可通过 maxBytes 提高到最多 8 MiB'],
              ['JSON 返回', '自动包装为 { success: true, data: ... }'],
              ['response: "raw"', '使用 pluginResponse() 返回未包装的文本或字节'],
            ],
          },
          { type: 'h2', text: 'Webhook 签名验证' },
          {
            type: 'p',
            text: '支付和集成 Webhook 通常需要对精确的请求字节验证 HMAC。新路由应声明请求体，并在 `ctx.input` 上验证，而不是重新读取 `ctx.request`：',
          },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/plugin.ts',
            code: `webhook: pluginRoute({
  methods: ["POST"],
  public: true,
  request: { body: "text", maxBytes: 8 * 1024 * 1024, headers: ["stripe-signature"] },
  handler: async (routeCtx) => {
    const raw = routeCtx.input; // string，直接用它验证 HMAC，然后按需 JSON.parse
    // ...
  },
}),`,
          },
          {
            type: 'note',
            tone: 'warn',
            text: '提供方对原始字节签名时使用 `body: "bytes"`。未声明的路由默认把 JSON 解析进 `ctx.input`，原始流已被消费，`ctx.request.text()` 等读取会失败，因此不要用未声明的 JSON 路由做新的 Webhook HMAC 校验。原生插件路由需用 `definePluginRoute()` 声明 `request.body`。',
          },
          {
            type: 'code',
            lang: 'bash',
            code: `curl -X POST https://your-site.com/_emdash/api/plugins/forms/create \\
  -H "Authorization: Bearer <token>" \\
  -H "Content-Type: application/json" \\
  -d '{"title": "Hello", "email": "user@example.com"}'`,
          },
          {
            type: 'note',
            tone: 'warn',
            text: '沙箱路由抛出异常时，EmDash 记录异常并返回 ROUTE_ERROR。异常消息可能出现在响应中，因此不要放入凭据、个人数据、内部路径或堆栈。',
          },
          {
            type: 'note',
            tone: 'info',
            text: '路由的 `cacheControl` 只应用于没有登录用户的成功公开 `GET` 与 `HEAD` 响应，其余响应使用 `private, no-store`。',
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/storage',
        title: '存储',
        subgroup: '沙箱插件',
        description: '用带索引查询的文档集合持久化插件数据。',
        blocks: [
          {
            type: 'p',
            text: '沙箱插件可以把记录存放在文档集合中。集合及索引必须在清单中声明，插件加载时 EmDash 会创建并更新对应索引。原生插件的集合 API 相同，区别只是把 storage 写在 definePlugin() 中。',
          },
          { type: 'h2', text: '在清单中声明集合' },
          {
            type: 'code',
            lang: 'jsonc',
            title: 'emdash-plugin.jsonc',
            code: `"storage": {
  "submissions": {
    "indexes": ["formId", "status", "createdAt", ["formId", "createdAt"]]
  },
  "forms": {
    "indexes": ["slug"]
  }
}`,
          },
          { type: 'h2', text: '运行时读写' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/plugin.ts',
            code: `const { submissions } = ctx.storage;

await submissions.put("sub_123", {
  formId: "contact",
  email: "user@example.com",
  status: "pending",
  createdAt: new Date().toISOString(),
});

const item = await submissions.get("sub_123");
ctx.log.info("Stored submission", { id: item?.formId });`,
          },
          {
            type: 'code',
            lang: 'typescript',
            code: `const result = await ctx.storage.submissions.query({
  where: {
    formId: "contact",
    status: { in: ["pending", "approved"] },
    createdAt: { gte: "2024-01-01" },
  },
  orderBy: { createdAt: "desc" },
  limit: 20,
  cursor: undefined,
});

// result.items、result.cursor、result.hasMore`,
          },
          { type: 'h2', text: '索引设计' },
          {
            type: 'table',
            headers: ['查询模式', '所需索引'],
            rows: [
              ['按 formId 过滤', '"formId"'],
              ['按 formId 过滤并按 createdAt 排序', '["formId", "createdAt"]'],
              ['仅按 createdAt 排序', '"createdAt"'],
              ['同时按 status 与 formId 过滤', '["status", "formId"]'],
            ],
          },
          {
            type: 'note',
            tone: 'info',
            title: '批量写入',
            text: '在 Cloudflare 沙箱适配器上，`putMany()` 按输入顺序以最多 100 项为一块写入，每块是一个事务。某块失败时整个失败块回滚（包括其中较早的写入和修订变化），已完成块保留，后续块不再尝试；整个调用不是原子的。失败后应先读取已存值再决定重试哪些项；需要每项独立提交时请依次 `await put()`。',
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/settings',
        title: '设置',
        subgroup: '沙箱插件',
        description: '保存经过加密的插件设置，并通过 Block Kit 页面进行编辑。',
        blocks: [
          {
            type: 'p',
            text: '沙箱插件通过 ctx.settings 保存站点级配置。Block Kit 后台页面负责加载当前值、接收修改、校验并通过同一插件作用域存储写回。声明为 type: "secret" 的字段会在写入数据库前加密。',
          },
          { type: 'h2', text: '读写设置' },
          {
            type: 'code',
            lang: 'typescript',
            code: `const enabled = (await ctx.settings.get<boolean>("enabled")) ?? true;
const maxItems = (await ctx.settings.get<number>("maxItems")) ?? 100;
await ctx.settings.set("enabled", enabled);
await ctx.kv.set("state:lastSync", new Date().toISOString());
const allSettings = await ctx.settings.list();`,
          },
          {
            type: 'ul',
            items: [
              'ctx.settings 保存用户可配置的值，例如 apiKey。',
              'ctx.kv 的 state: 前缀保存持久的内部状态，例如 state:lastSync。',
              'ctx.kv 的 cache: 前缀保存可复用的计算或远程数据，例如 cache:feed。',
              '设置按插件命名空间隔离，不同插件可以使用相同键名而互不影响。',
            ],
          },
          { type: 'h2', text: '添加设置页面' },
          {
            type: 'code',
            lang: 'jsonc',
            title: 'emdash-plugin.jsonc',
            code: `"admin": {
  "pages": [{ "path": "/settings", "label": "Settings", "icon": "settings" }],
  "settingsSchema": {
    "apiKey": { "type": "secret", "label": "API key" },
    "enabled": { "type": "boolean", "label": "Enabled", "default": true },
    "maxItems": { "type": "number", "label": "Max items", "default": 100 }
  }
}`,
          },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/plugin.ts',
            code: `routes: {
  admin: {
    handler: async (routeCtx, ctx) => {
      const interaction = routeCtx.input;
      if (interaction.type === "page_load") {
        return { blocks: [{ type: "header", text: "Plugin settings" }] };
      }
      if (interaction.type === "form_submit") {
        if (interaction.values.apiKey) {
          await ctx.settings.set("apiKey", interaction.values.apiKey);
        }
        await ctx.settings.set("enabled", interaction.values.enabled);
        return { blocks: [], toast: { message: "Settings saved", type: "success" } };
      }
      return { blocks: [] };
    },
  },
},`,
          },
          {
            type: 'note',
            tone: 'warn',
            title: '加密密钥要单独备份',
            text: '没有与已存信封指纹匹配的 EMDASH_ENCRYPTION_KEY 时，EmDash 无法解密 secret 设置。仅备份数据库无法恢复加密设置，请把完整密钥列表单独存入密钥管理服务。',
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/block-kit',
        title: 'Block Kit',
        subgroup: '沙箱插件',
        description: '用声明式 JSON 块构建插件页面、小组件和已保存条目的扩展界面。',
        blocks: [
          {
            type: 'p',
            text: 'Block Kit 让沙箱插件用 JSON 描述后台界面，由宿主渲染块，插件提供的 JavaScript 永远不会在浏览器中运行。原生插件也可以使用 Block Kit，特别是在不设置 admin.entry 时。',
          },
          { type: 'h2', text: '工作流程' },
          {
            type: 'ul',
            items: [
              '用户打开插件的后台页面，管理端向插件的 admin 路由发送 page_load 交互。',
              '插件返回包含块数组的 BlockResponse，管理端用 BlockRenderer 渲染。',
              '用户点击按钮或提交表单时，管理端把交互发回插件。',
              '插件返回新的块，循环继续。',
              '响应在渲染前会被校验，非法块、不安全 URL、未声明页面或超限响应都会被拒绝。',
            ],
          },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm add @emdash-cms/blocks zod`,
          },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/plugin.ts',
            code: `function renderSettings() {
  return {
    blocks: [
      { type: "header", text: "Save Log settings" },
      {
        type: "form",
        block_id: "settings",
        fields: [
          { type: "text_input", action_id: "api_url", label: "API URL" },
          { type: "toggle", action_id: "enabled", label: "Enabled", initial_value: true },
        ],
        submit: { label: "Save", action_id: "save" },
      },
    ],
  };
}`,
          },
          { type: 'h2', text: '常用块与元素' },
          {
            type: 'table',
            headers: ['类别', '可用于'],
            rows: [
              ['块', 'header、section、divider、fields、table、actions、stats、form、image、context、columns、empty、accordion、chart、banner、meter、code、tab'],
              ['元素', 'button、link、menu、text_input、number_input、select、toggle、secret_input、checkbox、combobox、date_input、radio'],
              ['限制', '响应最多 256 KiB、20 层嵌套、2000 个节点、每个数组 1000 项、每个字符串 64 KiB'],
            ],
          },
          {
            type: 'note',
            text: '页面和小组件需要管理员当前语言时，可读取 routeCtx.ui 的 locale 与文本方向。清单中的标签仍是静态字符串，管理端语言与 ctx.site.locale 描述的内容默认语言彼此独立。',
          },
          { type: 'h2', text: '为图片添加深色变体' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/index.ts',
            code: `import { elements } from "@emdash-cms/blocks";

const logo = elements.mediaPicker("logo", "Logo", { darkActionId: "logo_dark" });`,
          },
          {
            type: 'ul',
            items: [
              '原生插件 Portable Text 区块中的 `media_picker` 可设置 `darkActionId`（原始元素为 `dark_action_id`），编辑器会在主图下方显示 Add dark mode variant 按钮；`repeater` 中的 `media_picker` 同样适用。',
              '主值仍保存在 `logo` 下，变体 URL 保存在 `dark_action_id` 指定的键下（如 `logo_dark`）；渲染时传 `<Image image={node.logo} darkVariant={node.logo_dark} />`。',
              '`dark_action_id` 必须是非空字符串，不能与 `action_id`、同一区块或重复器中其他字段的 `action_id`/`dark_action_id` 或保留键（`url`、`id`、以 `_` 开头的键）重复，否则插件加载会抛错。移除主图会清除变体，替换主图则保留变体。',
            ],
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/capabilities',
        title: '能力与安全',
        subgroup: '沙箱插件',
        description: '声明插件需要的访问权限，并理解沙箱实际强制了什么、没有强制什么。',
        blocks: [
          {
            type: 'p',
            text: '沙箱插件默认隔离。除了读写自己的 KV 和存储，插件必须在清单中声明能力，沙箱桥会据此门控每个宿主 API：未声明 content:read 就没有 ctx.content，未声明 network:request 就没有 ctx.http。只声明当前版本真正需要的能力，注册表会在安装前把这些能力展示给站点运营者。',
          },
          { type: 'h2', text: '能力参考' },
          {
            type: 'table',
            headers: ['能力', '授予的访问'],
            rows: [
              ['content:read', '读取内容、翻译兄弟条目和公开 URL'],
              ['content:write', '创建、更新和删除内容，隐含 content:read'],
              ['content:publish', '发布、取消发布、排期和取消排期'],
              ['content:revisions:read', '读取保留的内容修订历史'],
              ['media:read / media:bytes:read / media:metadata:write', '分别读取媒体记录、文件字节和修改替代文本等元数据'],
              ['media:write', '上传、替换和删除媒体，隐含 media:read'],
              ['schema:read', '读取集合与字段定义'],
              ['taxonomies:read / taxonomies:write', '读取分类法或创建词条并分配'],
              ['redirects:read / redirects:write', '读取或修改重定向规则'],
              ['users:read', '按 ID、邮箱或列表查询用户'],
              ['email:send', '通过已配置的邮件提供者发送邮件'],
              ['network:request', '使用 ctx.http.fetch()，仅限 allowedHosts'],
              ['hooks.content-policy:register', '注册发布、排期和取消发布的策略钩子'],
            ],
          },
          { type: 'h2', text: '网络主机白名单' },
          {
            type: 'code',
            lang: 'jsonc',
            title: 'emdash-plugin.jsonc',
            code: `"capabilities": ["network:request"],
"allowedHosts": [
  "api.example.com",
  "*.cdn.example.com"
]`,
          },
          { type: 'h2', text: '沙箱强制的内容' },
          {
            type: 'ul',
            items: [
              '能力门控：PluginContext 只填充已声明能力对应的 API 对象。',
              '存储与 KV 作用域：所有操作限定在运行时插件 ID 及其声明的集合内。',
              '网络隔离：直接 fetch() 等原语被 runner 阻止，只能走带主机校验的 ctx.http.fetch()。',
              '无宿主绑定：插件看不到环境变量、文件系统或平台绑定。',
              '资源限制：Cloudflare runner 默认每次调用 50 ms CPU、30 个子请求、30 秒挂钟时间；Node.js workerd runner 只强制 30 秒挂钟时间。',
            ],
          },
          {
            type: 'note',
            tone: 'info',
            title: '白名单条目格式',
            text: '`allowedHosts` 的条目可以是主机名、IP 地址（IPv6 加方括号，如 `[2001:db8::1]`）、`*.` 前缀加主机名，或 `*`（允许所有主机）。包含协议、路径、端口或空白的条目不会匹配任何主机。`bylines:read` 现在也授予内容钩子事件中条目的 `byline` 与 `bylines` 字段。',
          },
          {
            type: 'note',
            tone: 'warn',
            title: '能力无法覆盖的部分',
            text: '能力是粗粒度的：content:write 可以编辑任意内容，而不只是插件自己创建的内容。运行时隔离也不构成对运营者的保密边界，能力声明不能替代对插件代码和发布者的审查。',
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/publishing',
        title: '打包与发布',
        subgroup: '沙箱插件',
        description: '打包沙箱插件并发布到 EmDash 插件注册表。',
        blocks: [
          {
            type: 'p',
            text: '发布只适用于沙箱插件，原生插件通过 npm 分发。可以直接用 CLI 发布，也可以使用自动发布服务从 GitHub Actions 构建和发布。两条路径都会把发布记录写入你的 Atmosphere 账号；只有显式使用 CLI 的 --url 路径时才需要单独的文件托管。',
          },
          { type: 'h2', text: '前置条件' },
          {
            type: 'ul',
            items: [
              '有效的 emdash-plugin.jsonc，包含 slug、publisher、license、作者以及安全联系人，可先用 emdash-plugin validate 确认。',
              '一个版本号，放在 package.json，或仅注册表插件放在清单中。',
              '用于发布的 Atmosphere 账号。',
              '注册表与记录格式仍属实验阶段，请把 @emdash-cms/plugin-cli 固定到精确版本。',
            ],
          },
          { type: 'h2', text: '登录与发布' },
          {
            type: 'code',
            lang: 'bash',
            code: `emdash-plugin login alice.example.com
emdash-plugin whoami
emdash-plugin validate
emdash-plugin bundle
emdash-plugin publish`,
          },
          { type: 'h2', text: 'bundle 校验' },
          {
            type: 'table',
            headers: ['检查项', '要求'],
            rows: [
              ['解压后大小', '总计不超过 256 KB，单文件不超过 128 KB，最多 20 个文件'],
              ['Node 内置模块', 'backend.js 不能导入 fs、path、child_process 等'],
              ['能力名称', '必须属于已识别集合，拼写错误会导致构建失败'],
              ['信任契约', 'network:request 与 allowedHosts 的交叉规则必须一致'],
              ['归档内容', 'manifest.json、backend.js 必需，README、icon、screenshots 可选'],
            ],
          },
          {
            type: 'note',
            tone: 'warn',
            title: '版本默认不可变',
            text: 'publish 拒绝在同一 slug 与版本上替换已有发布，再次发布前必须提升版本。扩大信任契约使用主版本，新增钩子或路由使用次版本，修复使用补丁版本。直接用 --allow-overwrite 改写已有版本可能被聚合器视为下架或替换事件。',
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/delegated-releases',
        title: '自动化发布',
        subgroup: '沙箱插件',
        description: '通过 GitHub Actions 和 EmDash 发布服务发布沙箱插件。',
        blocks: [
          {
            type: 'p',
            text: '自动发布在推送版本标签或手动运行 GitHub Actions 工作流时构建并发布沙箱插件。Atmosphere 账号继续拥有包档案和发布记录，GitHub 标识被批准的工作流，发布服务通过窄范围委托验证构建并写入发布。仓库中不保存 Atmosphere 账号凭据。',
          },
          { type: 'h2', text: '前置条件' },
          {
            type: 'ul',
            items: [
              '包含沙箱插件的公开 GitHub 仓库；验证器目前只信任公开的 GitHub Sigstore 根。',
              '把 @emdash-cms/plugin-cli 安装为开发依赖。',
              '有效的清单，slug、publisher、license、作者和安全联系人齐全，repo 指向规范的 GitHub URL。',
              'package.json 或清单中的版本号，以及 publisher 指定的 Atmosphere 账号。',
              '支持 passkey 的浏览器；发布审批需要用户验证。',
            ],
          },
          { type: 'h2', text: '生成工作流' },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm exec emdash-plugin validate
pnpm exec emdash-plugin login alice.example.com
pnpm exec emdash-plugin release setup`,
          },
          { type: 'h2', text: '触发发布与服务校验' },
          {
            type: 'code',
            lang: 'bash',
            code: `git tag gallery@1.2.3
git push origin gallery@1.2.3
pnpm exec emdash-plugin release prepare gallery@1.2.3`,
          },
          {
            type: 'ul',
            items: [
              'GitHub OIDC token 指向已授权的仓库、所有者、工作流、ref、环境、提交和托管 runner。',
              '包档案存在、由发布者签名、包含委托发布设置，并指向同一个规范仓库。',
              '请求的包与版本和构建产物一致，校验和与上传字节一致。',
              'GitHub 来源证明覆盖同一个包、仓库、工作流、提交和运行。',
              '发布记录声明的访问权限与包清单一致，且该版本尚不存在。',
            ],
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/migrating-to-the-cli',
        title: '迁移到 CLI',
        subgroup: '沙箱插件',
        description: '面向沙箱插件作者的破坏性变更，以及如何更新现有插件。',
        blocks: [
          {
            type: 'p',
            text: '本页面向按旧版 definePlugin() 结构编写的沙箱插件作者。下面各项不改变钩子或路由的运行时行为，而是改变插件的声明、构建和发布方式。原生插件继续使用 emdash 的 definePlugin() 与 PluginDefinition，不受影响。',
          },
          { type: 'h2', text: '包名与二进制' },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm remove @emdash-cms/registry-cli
pnpm add -D @emdash-cms/plugin-cli
emdash-plugin validate
emdash-plugin build`,
          },
          { type: 'h2', text: '能力名称对照' },
          {
            type: 'table',
            headers: ['旧名称', '当前名称'],
            rows: [
              ['network:fetch', 'network:request'],
              ['network:fetch:any', 'network:request:unrestricted'],
              ['read:content', 'content:read'],
              ['write:content', 'content:write'],
              ['read:media', 'media:read'],
              ['write:media', 'media:write'],
              ['read:users', 'users:read'],
              ['email:provide', 'hooks.email-transport:register'],
              ['page:inject', 'hooks.page-fragments:register'],
            ],
          },
          { type: 'h2', text: '插件结构变更' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/plugin.ts',
            code: `import type { SandboxedPlugin } from "emdash/plugin";

const plugin: SandboxedPlugin = {
  hooks: {
    "content:beforeSave": {
      handler: async (event, ctx) => {
        return event.content;
      },
    },
  },
};

export default plugin;`,
          },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm test
pnpm exec emdash-plugin validate
pnpm exec emdash-plugin build
pnpm exec emdash-plugin bundle --validate-only`,
          },
        ],
      },
      {
        slug: 'plugins/creating-plugins/testing',
        title: '测试插件',
        subgroup: '沙箱插件',
        description: '在 Vitest 中通过 EmDash 的生产沙箱边界运行插件钩子和路由。',
        blocks: [
          {
            type: 'p',
            text: '@emdash-cms/plugin-test 会构建沙箱插件，并通过本地 Worker Loader 绑定运行测试，使用 EmDash 生产环境的 Cloudflare 沙箱包装器和 PluginBridge。createPluginTestHost() 直接跨沙箱传输调用钩子或路由，createPluginRuntimeTestHost() 则运行真实的 EmDash 内容、插件激活、媒体、评论、定时任务和路由动作。',
          },
          { type: 'h2', text: '安装与配置' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'vitest.config.ts',
            code: `import { emdashPluginTest } from "@emdash-cms/plugin-test/config";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [emdashPluginTest()],
});`,
          },
          { type: 'h2', text: '传输层与钩子测试' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'tests/plugin.test.ts',
            code: `import { afterEach, describe, expect, it } from "vitest";
import { createPluginTestHost, type PluginTestHost } from "@emdash-cms/plugin-test";

let host: PluginTestHost | undefined;

afterEach(async () => {
  await host?.dispose();
  host = undefined;
});

describe("health route", () => {
  it("identifies the plugin", async () => {
    host = await createPluginTestHost();
    await expect(host.invokeRoute("health")).resolves.toEqual({
      ok: true,
      plugin: "save-log",
    });
  });
});`,
          },
          { type: 'h2', text: '运行时测试' },
          {
            type: 'code',
            lang: 'typescript',
            code: `host = await createPluginRuntimeTestHost();
await host.fixtures.collection({
  slug: "posts",
  fields: [{ slug: "title", label: "Title", type: "string" }],
});

const result = await host.actions.content.create("posts", {
  data: { title: "First post" },
});
expect(result).toMatchObject({ success: true });`,
          },
          {
            type: 'note',
            tone: 'warn',
            text: '两个测试宿主都不渲染 EmDash 管理应用，也不复现 Cloudflare 部署的 CPU、内存和子请求限制。浏览器流程请使用一次性站点，限制相关的行为请在 Cloudflare 预览或预发布环境验证。',
          },
        ],
      },
      {
        slug: 'plugins/creating-native-plugins/your-first-native-plugin',
        title: '第一个原生插件',
        subgroup: '原生插件',
        description: '创建、注册并运行一个与 Astro 站点同进程的 EmDash 插件。',
        blocks: [
          {
            type: 'p',
            text: '原生插件是一个 npm 包，EmDash 会把它导入到与 Astro 站点相同的进程。本教程创建一个记录内容保存的插件，把它安装到站点并在 astro.config.mjs 中注册。只有当插件需要 React 后台组件、Astro 渲染组件或可信页面片段时才应选择原生格式。',
          },
          { type: 'h2', text: '创建包' },
          {
            type: 'code',
            lang: 'json',
            title: 'package.json',
            code: `{
  "name": "@example/plugin-activity",
  "version": "0.1.0",
  "type": "module",
  "main": "./dist/index.mjs",
  "exports": {
    ".": { "types": "./dist/index.d.mts", "import": "./dist/index.mjs" }
  },
  "files": ["dist"],
  "scripts": {
    "build": "tsdown src/index.ts --format esm --dts --clean",
    "dev": "tsdown src/index.ts --format esm --dts --watch"
  },
  "peerDependencies": { "emdash": "*" }
}`,
          },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/index.ts',
            code: `import { definePlugin } from "emdash";
import type { PluginDescriptor } from "emdash";

export function activityPlugin(): PluginDescriptor {
  return {
    id: "plugin-activity",
    version: "0.1.0",
    format: "native",
    entrypoint: "@example/plugin-activity",
  };
}

export function createPlugin() {
  return definePlugin({
    id: "plugin-activity",
    version: "0.1.0",
    capabilities: ["content:read"],
    hooks: {
      "content:afterSave": async (event, ctx) => {
        ctx.log.info("Content saved", {
          collection: event.collection,
          contentId: event.content.id,
          isNew: event.isNew,
        });
      },
    },
  });
}

export default createPlugin;`,
          },
          { type: 'h2', text: '注册到站点' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'astro.config.mjs',
            code: `import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import { activityPlugin } from "@example/plugin-activity";

export default defineConfig({
  integrations: [
    emdash({
      plugins: [activityPlugin()],
    }),
  ],
});`,
          },
          {
            type: 'ul',
            items: [
              '描述符工厂在 Astro 求值配置时运行，返回可序列化的构建期元数据：id、version、format、entrypoint 和 options。',
              '命名导出 createPlugin 在 EmDash 初始化时运行，EmDash 按名称导入它并传入序列化后的 options。',
              '描述符与 definePlugin() 中的 id 和 version 必须一致；插件 ID 使用不带作用域的 kebab-case，以便占用单个路由路径段。',
              '原生描述符必须放在 plugins 中，EmDash 会拒绝 sandboxed 数组中的原生描述符。',
              '原生插件路由若用于 Webhook，需用 `definePluginRoute()` 声明 `request.body`，并在 `ctx.input` 上验证 HMAC；未声明请求体的路由在填充 `ctx.input` 时已消费原始流，不适合原始字节签名校验。',
            ],
          },
          {
            type: 'note',
            tone: 'warn',
            text: '能力声明会门控通过 ctx 暴露的 API，但原生插件没有隔离边界：它可以导入宿主包、读取环境变量、直接 fetch() 并影响宿主进程。只安装来自可信发布者的原生包。',
          },
        ],
      },
      {
        slug: 'plugins/creating-native-plugins/react-admin',
        title: 'React 管理页面与小组件',
        subgroup: '原生插件',
        description:
          '为原生插件添加生成的设置表单、React 页面、仪表盘小组件、字段小组件、编辑器面板和内容列表列。',
        blocks: [
          {
            type: 'p',
            text: '原生插件可以把受信任的 React 组件加载进 EmDash 管理端。导航、页面路由、仪表盘卡片、编辑器布局、内容表格、认证和错误边界仍由宿主控制，插件只提供组件和放置所需的元数据。如果只需要设置表单，优先使用 admin.settingsSchema。',
          },
          { type: 'h2', text: '生成的设置表单' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/index.ts',
            code: `return definePlugin({
  id: "plugin-activity",
  version: "0.1.0",
  admin: {
    settingsSchema: {
      projectName: { type: "string", label: "Project name", multiline: true },
      mode: {
        type: "select",
        label: "Recording mode",
        options: [
          { value: "creates", label: "New entries only" },
          { value: "all", label: "New and updated entries" },
        ],
        default: "all",
      },
      retentionDays: { type: "number", label: "Retention in days", min: 1, max: 365, default: 30 },
      enabled: { type: "boolean", label: "Record activity", default: true },
      exportToken: { type: "secret", label: "Export token" },
    },
  },
});`,
          },
          { type: 'h2', text: 'React 入口与页面' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/index.ts',
            code: `export function activityPlugin(): PluginDescriptor {
  return {
    id: "plugin-activity",
    version: "0.1.0",
    format: "native",
    entrypoint: "@example/plugin-activity",
    adminEntry: "@example/plugin-activity/admin",
  };
}

export function createPlugin() {
  return definePlugin({
    id: "plugin-activity",
    version: "0.1.0",
    admin: {
      entry: "@example/plugin-activity/admin",
      pages: [{ path: "/activity", label: "Activity", icon: "clock" }],
      widgets: [{ id: "recent-activity", title: "Recent activity", size: "half" }],
    },
  });
}`,
          },
          { type: 'h2', text: '面板与列表列' },
          {
            type: 'ul',
            items: [
              '编辑器面板通过 contentEditorPanels 导出，显示在已保存条目的设置侧栏，新建条目时不会挂载。',
              '面板可读取 editorDraft 的未保存值，并用 patch() 把值写入表单而不保存。',
              '内容列表列通过 contentListColumns 导出，只提供只读单元格，宿主负责分页、行操作和加载状态。',
              '列表列在表格窄于 42rem 时隐藏，编辑器必须触达的信息应同时放在编辑器面板中。',
            ],
          },
          {
            type: 'note',
            tone: 'warn',
            title: '匹配管理端的 Kumo 版本',
            text: '导入了 @cloudflare/kumo 的 ./admin 入口必须使用与 @emdash-cms/admin 相同的精确版本，否则会安装第二份 Kumo，组件样式可能缺失或不可见。',
          },
        ],
      },
      {
        slug: 'plugins/creating-native-plugins/portable-text-components',
        title: 'Portable Text 组件',
        subgroup: '原生插件',
        description: '在编辑器中定义插件块，并为公开站点提供对应的 Astro 渲染组件。',
        blocks: [
          {
            type: 'p',
            text: '插件定义的 Portable Text 块由两部分组成：声明式块定义告诉 EmDash 编辑器如何插入和编辑该块，Astro 组件负责在公开站点渲染已保存的块。块定义属于共享插件运行时，沙箱插件也能提供；从包中加载 Astro 组件则需要原生描述符。',
          },
          { type: 'h2', text: '定义编辑器块' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/index.ts',
            code: `return definePlugin({
  id: "plugin-callout",
  version: "0.1.0",
  admin: {
    portableTextBlocks: [
      {
        type: "callout",
        label: "Callout",
        icon: "info",
        category: "Sections",
        fields: [
          { type: "text_input", action_id: "heading", label: "Heading" },
          { type: "text_input", action_id: "body", label: "Body", multiline: true },
          {
            type: "select",
            action_id: "tone",
            label: "Tone",
            options: [
              { value: "note", label: "Note" },
              { value: "warning", label: "Warning" },
            ],
            initial_value: "note",
          },
        ],
      },
    ],
  },
});`,
          },
          { type: 'h2', text: '提供 Astro 渲染组件' },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/astro/Callout.astro',
            code: `---
interface Props {
  node: {
    _type: "callout";
    _key: string;
    heading?: string;
    body?: string;
    tone?: "note" | "warning";
  };
}

const { node } = Astro.props;
---

<aside class:list={["callout", "callout--" + (node.tone ?? "note")]}>
  {node.heading && <p><strong>{node.heading}</strong></p>}
  {node.body && <p>{node.body}</p>}
</aside>`,
          },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/astro/index.ts',
            code: `import Callout from "./Callout.astro";

export const blockComponents = {
  callout: Callout,
};`,
          },
          { type: 'h2', text: '渲染顺序与覆盖' },
          {
            type: 'ul',
            items: [
              'EmDash 内置组件优先级最低，其次是插件 blockComponents，最后由站点传给 <PortableText> 的组件覆盖。',
              '同一 type 键以后出现的条目为准，因此站点可以只替换 callout 的渲染组件而保留插件的编辑器定义。',
              '沙箱插件只能贡献声明式块定义，无法使用 componentsEntry，站点需要自行提供渲染组件或另装可信包。',
              '块定义的 `fields` 设为空数组表示该块没有任何需要填写的内容，编辑器会直接插入而不弹出对话框。',
            ],
          },
        ],
      },
      {
        slug: 'plugins/creating-native-plugins/page-fragments',
        title: '页面片段',
        subgroup: '原生插件',
        description: '向公开页面的插入点添加受信任的脚本或 HTML。',
        blocks: [
          {
            type: 'p',
            text: 'page:fragments 钩子把脚本或原始 HTML 注入渲染后公开页面的 head 或 body。它适合结构化元数据无法表达、必须在浏览器运行的代码，例如带 noscript 回退的分析加载器。片段作为第一方页面代码执行，只对受信任的进程内插件开放，沙箱插件永远不会贡献片段。',
          },
          { type: 'h2', text: '声明能力与钩子' },
          {
            type: 'code',
            lang: 'typescript',
            title: 'src/index.ts',
            code: `return definePlugin({
  id: "plugin-analytics",
  version: "0.1.0",
  capabilities: ["hooks.page-fragments:register"],
  hooks: {
    "page:fragments": async (event, ctx) => {
      const analyticsId = await ctx.settings.get<string>("analyticsId");
      if (!analyticsId || event.page.path.startsWith("/_emdash/")) return null;
      const encodedId = encodeURIComponent(analyticsId);
      return [
        {
          kind: "external-script",
          placement: "head",
          src: "https://analytics.example.com/client.js?id=" + encodedId,
          async: true,
          key: "analytics-client",
        },
        {
          kind: "html",
          placement: "body:end",
          html: "<noscript>Analytics requires JavaScript.</noscript>",
          key: "analytics-fallback",
        },
      ];
    },
  },
});`,
          },
          { type: 'h2', text: '布局中的插入点' },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/layouts/Base.astro',
            code: `---
import { createPublicPageContext } from "emdash/page";
import { EmDashBodyEnd, EmDashBodyStart, EmDashHead } from "emdash/ui/hooks";

const page = createPublicPageContext({
  Astro,
  kind: "custom",
  pageType: "website",
  title: "Example",
});
---

<html lang="en">
  <head><EmDashHead page={page} /></head>
  <body>
    <EmDashBodyStart page={page} />
    <slot />
    <EmDashBodyEnd page={page} />
  </body>
</html>`,
          },
          { type: 'h2', text: '贡献类型' },
          {
            type: 'table',
            headers: ['kind', '必需字段', '输出'],
            rows: [
              ['external-script', 'placement、src', '渲染 <script src> 元素'],
              ['inline-script', 'placement、code', '把 code 放进 <script> 元素'],
              ['html', 'placement、html', '原样插入 HTML，不做净化'],
            ],
          },
          {
            type: 'note',
            tone: 'warn',
            text: '需要 meta 标签、canonical 或 alternate 链接或 JSON-LD 时，应改用同时支持沙箱插件的 page:metadata。原生片段可以读取宿主进程密钥，永远不要把服务端密钥放进片段。',
          },
        ],
      },
      {
        slug: 'plugins/creating-native-plugins/distributing',
        title: '分发原生插件',
        subgroup: '原生插件',
        description: '构建、检查、发布并从 npm 安装原生插件包。',
        blocks: [
          {
            type: 'p',
            text: '原生插件是安装在宿主项目中并在 astro.config.mjs 注册的 npm 包。包需要为描述符和 createPlugin() 提供已构建的服务端入口；如果还提供 React 或 Astro 组件，应作为独立的源码入口导出，让宿主针对正确环境编译。dist/ 是生成目录，但 src/admin/ 与 src/astro/ 必须留在发布包中。',
          },
          { type: 'h2', text: '包布局与导出' },
          {
            type: 'code',
            lang: 'json',
            title: 'package.json',
            code: `{
  "name": "@example/plugin-activity",
  "version": "0.1.0",
  "type": "module",
  "main": "./dist/index.mjs",
  "exports": {
    ".": { "types": "./dist/index.d.mts", "import": "./dist/index.mjs" },
    "./admin": "./src/admin/index.tsx",
    "./astro": "./src/astro/index.ts"
  },
  "files": ["dist", "src/admin", "src/astro"],
  "scripts": {
    "build": "tsdown src/index.ts --format esm --dts --clean",
    "prepublishOnly": "pnpm typecheck && pnpm build"
  },
  "peerDependencies": {
    "@cloudflare/kumo": "2.19.0",
    "@emdash-cms/admin": "*",
    "@lingui/core": "*",
    "@lingui/react": "*",
    "astro": ">=6.0.0-beta.0",
    "emdash": "*",
    "react": "^18.0.0 || ^19.0.0"
  }
}`,
          },
          { type: 'h2', text: '版本与 Kumo 对齐' },
          {
            type: 'code',
            lang: 'bash',
            code: `npm view @emdash-cms/admin@latest dependencies.@cloudflare/kumo
pnpm why @cloudflare/kumo`,
          },
          { type: 'h2', text: '检查与发布' },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm typecheck
pnpm build
npm pack
pnpm add ../plugin-activity/example-plugin-activity-0.1.0.tgz
npm publish --access public`,
          },
          {
            type: 'p',
            text: '发布前用 npm pack 检查 tarball 是否包含 dist/index.mjs、dist/index.d.mts 以及 ./admin 与 ./astro 可达的全部源码文件。只做服务端测试无法发现缺失的浏览器或 .astro 源文件，应在一次性站点中注册并构建后才能确认。',
          },
        ],
      },
      {
        slug: 'plugins/registry-client',
        title: '查询注册表',
        description:
          '使用 @emdash-cms/registry-client 针对注册表的公开发现 API 构建插件目录、搜索页或发布订阅。',
        blocks: [
          {
            type: 'p',
            text: '这是为基于插件注册表构建自有软件的进阶主题。如果只是要在 EmDash 站点上安装插件，只需在配置中启用注册表并使用管理面板。注册表的发现侧是公开只读 API，客户端可在 Node、Workers、浏览器或 Astro 站点中使用。',
          },
          { type: 'h2', text: '安装' },
          {
            type: 'code',
            lang: 'bash',
            code: `npm install @emdash-cms/registry-client@0.6.0`,
          },
          { type: 'h2', text: '列出与解析包' },
          {
            type: 'code',
            lang: 'astro',
            title: 'src/pages/plugins/index.astro',
            code: `---
import { DiscoveryClient } from "@emdash-cms/registry-client/discovery";

const discovery = new DiscoveryClient({
  aggregatorUrl: "https://registry.emdashcms.com",
});

const { packages } = await discovery.searchPackages({ q: "", limit: 50 });
---

<ul>
  {packages.map((pkg) => (
    <li>
      <a href={"/plugins/" + (pkg.handle ? "@" + pkg.handle : pkg.did) + "/" + pkg.slug}>
        {pkg.profile?.name ?? pkg.slug}
      </a>
      {pkg.latestVersion && <span>v{pkg.latestVersion}</span>}
    </li>
  ))}
</ul>`,
          },
          { type: 'h2', text: '发现方法' },
          {
            type: 'ul',
            items: [
              'searchPackages({ q, capability, limit, cursor }) 进行自由文本搜索，可按能力过滤，返回 packages 与 cursor。',
              'resolvePackage({ handle, slug }) 按 handle 与 slug 解析包。',
              'getPackage({ did, slug }) 按 DID 与 slug 获取包。',
              'listReleases({ did, package, limit, cursor }) 按语义版本降序列出发布，包含已撤下的版本。',
              'getLatestRelease({ did, package }) 获取聚合器选出的最高未撤下版本。',
            ],
          },
          {
            type: 'ul',
            items: [
              '聚合器是不可信的索引，客户端在边界处逐条校验，profile 和 release 可能为 null。',
              '校验只检查结构而不检查 URL 安全性，把注册表 URL 放进 href 或 src 前应自行限定为 http 与 https。',
              '非 2xx 响应会抛出 ClientResponseError，包含 error、description、status 和 headers。',
              '显示发布前可用 evaluateRegistryReleaseWithdrawal 判断是否已撤下，无效标签数据按失败关闭处理。',
            ],
          },
        ],
      },
      {
        slug: 'plugins/field-kit',
        title: 'Field Kit',
        description: '通过种子文件中的字段 options 为 JSON 字段配置可组合的小部件。',
        blocks: [
          {
            type: 'p',
            text: 'EmDash 的 json 字段类型保存任意结构化数据，默认编辑器是单行原始 JSON 输入框。Field Kit 是一个一方原生插件，提供四种通过字段 options 配置的小部件，把普通 JSON 存回字段原有列。移除插件后内容数据仍然保留。',
          },
          { type: 'h2', text: '安装与挂载' },
          {
            type: 'code',
            lang: 'bash',
            code: `npm i @emdash-cms/plugin-field-kit`,
          },
          {
            type: 'code',
            lang: 'typescript',
            title: 'astro.config.mjs',
            code: `import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import { fieldKitPlugin } from "@emdash-cms/plugin-field-kit";

export default defineConfig({
  integrations: [
    emdash({
      plugins: [fieldKitPlugin()],
    }),
  ],
});`,
          },
          {
            type: 'code',
            lang: 'json',
            title: 'seed 字段定义',
            code: `{
  "slug": "ingredients",
  "type": "json",
  "widget": "field-kit:list",
  "options": {
    "fields": [
      { "key": "name", "label": "Name", "type": "text", "required": true }
    ]
  }
}`,
          },
          { type: 'h2', text: '小部件一览' },
          {
            type: 'table',
            headers: ['小部件', '用途', '存储值'],
            rows: [
              ['object-form', '扁平 JSON 对象的内联表单', '{ key: value, ... }'],
              ['list', '支持添加、删除和重排的有序数组编辑器', '[{ ... }, ...]'],
              ['grid', '行列矩阵', '{ rowKey: { colKey: value } }'],
              ['tags', '自由形式的标签输入', '["tag1", "tag2"]'],
            ],
          },
          {
            type: 'note',
            text: '小部件只在字段原有列中写入普通 JSON，即使更换小部件形状，已存储对象上的未知键也会在下次写入时保留，因此可以在不丢失旧数据的前提下演进 schema。',
          },
        ],
      },
      {
        slug: 'plugins/ai-search',
        title: 'AI 搜索',
        description: '通过一方 AI 搜索插件把 Cloudflare AI Search 接入 EmDash 站点。',
        blocks: [
          {
            type: 'p',
            text: 'AI 搜索是一个一方原生插件，把已发布内容索引到 Cloudflare AI Search 实例，并向站点提供搜索结果。它会随内容变化保持索引更新，可在 Cloudflare Workers 和 Node.js 上运行。',
          },
          { type: 'h2', text: '安装' },
          {
            type: 'code',
            lang: 'bash',
            code: `pnpm add @emdash-cms/plugin-ai-search`,
          },
          {
            type: 'code',
            lang: 'javascript',
            title: 'astro.config.mjs',
            code: `import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import { aiSearch } from "@emdash-cms/plugin-ai-search";

export default defineConfig({
  integrations: [
    emdash({
      plugins: [aiSearch()],
    }),
  ],
});`,
          },
          { type: 'h2', text: '连接方式' },
          {
            type: 'code',
            lang: 'bash',
            title: '.env',
            code: `EMDASH_AI_SEARCH_ACCOUNT_ID=your-account-id
EMDASH_AI_SEARCH_API_TOKEN=your-api-token
EMDASH_AI_SEARCH_NAMESPACE=default`,
          },
          {
            type: 'ul',
            items: [
              '把 AiSearch 组件加入布局以渲染搜索按钮并支持 Cmd 或 Ctrl 加 K 打开搜索弹窗，每个页面渲染一次。',
              '部署后在管理端打开 AI Search，按向导选择要索引的内容源并选择 Build index。',
              '索引构建开始后搜索即可用，后续内容变化会自动更新索引。',
              'binding 选项默认 AI_SEARCH，instance 选项默认 emdash，命名空间在构建索引前选定。',
              '在 Cloudflare Workers 上，AI Search 命名空间绑定在 `cloudflare.config.ts` 的 `worker.env` 中声明为 `AI_SEARCH: bindings.aiSearchNamespace({ namespace: "default" })`（`@astrojs/cloudflare` 14 在 `wrangler.jsonc` 中写 `ai_search_namespaces`）。',
            ],
          },
          {
            type: 'note',
            tone: 'warn',
            title: 'API token 的限流',
            text: '使用 API token 时，索引、管理端和访客搜索都会调用 Cloudflare API，每个 token 限制为每 5 分钟 1200 次请求。Workers 绑定不计入该限额，繁忙的 Workers 站点应使用绑定。索引最多使用一半额度，约每 7000 条记录需要一小时。每个 EmDash 进程还限制每个 IP 每分钟 30 次搜索。',
          },
        ],
      },
    ],
  },
]
