import type { DocSection } from '../types'

export const guidesSections2: DocSection[] = [
  {
    slug: 'change-domain',
    title: '迁移到新域名',
    description: '把站点从旧地址切换到新域名，并保证切换后仍能正常登录。',
    blocks: [
      {
        type: 'p',
        text: 'Settings > General 里的 Site URL 是站点的公开地址。邮件、插件、sitemap、robots.txt、hreflang、社交图片与 SEO 面板中的 canonical 链接都会使用它。修改要通过 Change domain 对话框完成，EmDash 会先确认新域名已经能提供本站内容，再执行切换。只有管理员可以修改域名。',
      },
      {
        type: 'ul',
        items: [
          '先把新域名的 DNS 记录和证书准备好，并通过 https 指向当前站点，否则切换检查会失败。',
          'Cloudflare Workers 部署在 Workers & Pages 的 Domains 选项卡添加自定义域名；Node 部署则把域名路由到同一台服务器。',
          '在浏览器打开 https://新域名/_emdash/admin，能看到 EmDash 登录页说明域名已就绪。',
        ],
      },
      {
        type: 'code',
        lang: 'js',
        title: 'astro.config.mjs',
        code: `emdash({
  siteUrl: "https://example.com",
  allowedOrigins: ["https://new.example.com"],
});`,
      },
      {
        type: 'h2',
        text: '切换步骤',
      },
      {
        type: 'ul',
        items: [
          '打开 Settings > General，在 Site URL 旁选择 Change domain。',
          '输入新域名，例如 www.example.com，也可以写完整来源 https://www.example.com；不支持路径和端口。',
          '选择 Check and switch。EmDash 会请求新域名下的 /_emdash/api/site/domain-proof 获取一次性校验码，匹配后写入新的 Site URL。',
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: 'Passkey 与旧地址',
        text: 'Passkey 只在其创建时的地址有效。迁移后旧地址上的 passkey 不能在新地址使用，应先在旧地址保持登录，通过 Settings > General 的 Continue on 新域名 按钮完成一次性跳转，再在新地址注册 passkey。确认所有管理员都能在新地址登录后，才移除旧地址。',
      },
      {
        type: 'table',
        headers: ['报错信息', '含义与处理'],
        rows: [
          ['does not resolve to a public address', '域名还没有公开 DNS 记录，或解析到内网，先完成 DNS 配置。'],
          ['Could not reach https://…', '请求超时或连接失败，常见原因是证书尚未生效，等待后重试。'],
          ['Could not verify that … serves this site', '响应里没有校验码，可能仍指向旧主机，或被 Cloudflare Access 之类的登录页挡住。'],
        ],
      },
    ],
  },
  {
    slug: 'seo',
    title: '内置 SEO',
    description: 'EmDash 为内容条目、页面 head、sitemap、robots.txt 和重定向提供的内置 SEO 能力。',
    blocks: [
      {
        type: 'p',
        text: 'EmDash 的 SEO 能力覆盖内容级 SEO 面板、页面 head 元数据、结构化数据、sitemap、robots.txt 以及重定向与 404 日志。大多数功能需要集合开启 SEO，并在页面 head 中渲染 <EmDashHead> 组件。',
      },
      {
        type: 'table',
        headers: ['功能', '输出', '前提'],
        rows: [
          ['SEO 面板', '每个条目的标题、描述、图片、canonical 与 no-index', '集合开启 SEO'],
          ['Head 元数据', 'description、robots、canonical、Open Graph、Twitter Card，以及 generator（默认 EmDash 主版本）', '页面 head 渲染 <EmDashHead>'],
          ['结构化数据', 'JSON-LD 的 BlogPosting 或 WebSite', '页面 head 渲染 <EmDashHead>'],
          ['Sitemap', '/sitemap.xml 与 /sitemap-{collection}.xml', '集合开启 SEO'],
          ['Staging', '全站 noindex', '向导创建的站点，且渲染 <EmDashHead>'],
        ],
      },
      {
        type: 'code',
        lang: 'json',
        title: 'seed/seed.json',
        code: `{
  "version": "1",
  "collections": [
    {
      "slug": "posts",
      "label": "Posts",
      "urlPattern": "/posts/{slug}",
      "supports": ["drafts", "revisions", "seo"],
      "fields": [
        { "slug": "title", "label": "Title", "type": "string", "required": true }
      ]
    }
  ]
}`,
      },
      {
        type: 'h2',
        text: '在内容页渲染 SEO 元数据',
      },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/posts/[slug].astro',
        code: `---
import { getEmDashEntry, getSeoMeta, getSiteSettings } from "emdash";
import { createPublicPageContext } from "emdash/page";
import { EmDashHead } from "emdash/ui/hooks";

const { entry: post } = await getEmDashEntry("posts", Astro.params.slug);
const settings = await getSiteSettings();
const seo = getSeoMeta(post, {
  siteTitle: settings.title,
  siteUrl: settings.url || Astro.url.origin,
  path: Astro.url.pathname,
});
const page = createPublicPageContext({
  Astro,
  kind: "content",
  title: seo.title,
  description: seo.description,
  canonical: seo.canonical,
  content: { collection: "posts", id: post.data.id, slug: post.data.slug },
});
---
<html>
  <head>
    <title>{seo.title}</title>
    <EmDashHead page={page} />
  </head>
  <body><h1>{post.data.title}</h1></body>
</html>`,
      },
      {
        type: 'ul',
        items: [
          '/sitemap.xml 是索引，每个集合对应一个 /sitemap-{collection}.xml，单个子 sitemap 最多 2000 条，超出后追加 -2、-3 等分页。',
          '/robots.txt 默认允许所有爬虫、禁止 /_emdash/ 并声明 sitemap；可在 Settings > SEO 中替换，也可用 src/pages/robots.txt.ts 覆盖路由。',
          '删除或改名已发布条目的 slug 时，EmDash 会自动创建 301 重定向并压缩重定向链；404 日志最多保留 10000 条路径。',
          'Sitemap 与 robots.txt 的绝对地址优先取 Site URL，其次取 siteUrl 配置或 EMDASH_SITE_URL 环境变量，最后回退到请求来源。',
          '`<EmDashHead>` 会添加带 EmDash 主版本的 `generator` meta 标签（如 `EmDash 1`），可在配置中设置 `generator: false` 移除；插件无法替换或移除它，插件自己的 generator 标签会另起一个。',
          '布局钩子 `EmDashHead`、`EmDashBodyStart`、`EmDashBodyEnd` 建议从 `emdash/ui/hooks` 导入，避免仅因布局而加载 Portable Text 样式；`emdash/ui` 仍保留兼容导出。',
        ],
      },
      { type: 'h2', text: '重定向与 404 日志' },
      {
        type: 'ul',
        items: [
          '重定向规则匹配请求路径并忽略查询字符串；跳转会在目标片段前保留请求查询字符串（如 utm_source、gclid）。若目标自带查询字符串则以其为准，不合并请求参数。',
          '要丢弃传入参数，把目标写成空查询：`/landing?`，带片段时为 `/landing?#details`。`410` / `451` 规则只返回状态码，不带跳转目标。',
          '`/_emdash/*`、`/_image` 和 Astro server islands 路由（默认 `/_server-islands/[name]`）会跳过重定向匹配与 404 日志；带文件扩展名的路径只匹配精确规则，也不记入 404 日志。',
          '配置 `base`（如 `/blog`）时，重定向源路径包含完整请求路径（含 base），目标按原样使用；自动 slug 变更重定向会包含 base，手动规则需要自行加上。升级不会重写已存规则，若旧自动规则缺少 base，请在 Redirects 中为源和目标都补上。',
          '在配置中设置 `notFoundLog: false` 可关闭 404 日志（默认记录 Referer 与 User-Agent）；重定向和 gone 规则仍会匹配，已有日志保留。',
        ],
      },
      {
        type: 'note',
        tone: 'info',
        title: '发布前的 Staging',
        text: '通过安装向导创建的站点默认处于 staging，<EmDashHead> 会为每个页面输出 noindex, nofollow。确认上线后在 Settings > General 的 Site Status 选择 Go live；staging 不是访问控制，需要私密性时应配合 Cloudflare Access 等登录保护。',
      },
    ],
  },
  {
    slug: 'google-adsense',
    title: 'Google AdSense',
    description: '在 EmDash 驱动的 Astro 站点中接入 AdSense 校验、广告脚本与根目录 ads.txt。',
    blocks: [
      {
        type: 'p',
        text: 'AdSense 通过站点自身的 Astro 布局和静态文件接入，不需要 EmDash 插件。你需要站点源码与部署权限，以及 AdSense 账号提供的校验代码和发布商 ID。站点是否通过审核、广告是否投放以及同意管理要求都由 Google 决定。',
      },
      {
        type: 'ul',
        items: [
          '在公共页面共用的布局中操作，博客模板里通常是 src/layouts/Base.astro，保留其中已有的 <EmDashHead> 和其他 head 内容。',
          '把 AdSense 加载脚本粘贴到布局的 head 中，整站只加载一次，多个广告单元共用。',
          'Meta 标签校验方式需放入 google-adsense-account；EmDash 的 Settings > SEO 中 Google Verification 输出的是 google-site-verification，不能混用。',
        ],
      },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/layouts/Base.astro（head 内）',
        code: `<script
  is:inline
  async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-0000000000000000"
  crossorigin="anonymous"
></script>

<meta name="google-adsense-account" content="ca-pub-0000000000000000" />`,
      },
      {
        type: 'code',
        lang: 'text',
        title: 'public/ads.txt',
        code: `google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0`,
      },
      {
        type: 'note',
        tone: 'warn',
        title: '安全与合规',
        text: '可执行广告代码应放在受信任的站点源码中，而不是文章内容里。启用广告脚本前先满足适用的同意要求；若站点设置了 Content Security Policy，需要按 Google 当前要求放行相关资源。ads.txt 应放在项目 public 目录，不要放入 EmDash 媒体库。',
      },
      {
        type: 'ul',
        items: [
          '部署后确认页面源码的 head 中包含所选校验标签或脚本，且只有一个共享加载器。',
          '访问 https://你的域名/ads.txt，应返回纯文本而不是 404 或 HTML。',
          '检查浏览器网络与控制台，确认没有被安全策略拦截的请求；广告拦截插件可能影响本地验证。',
        ],
      },
    ],
  },
  {
    slug: 'authentication',
    title: '身份认证',
    description: '以 Passkey 为主的登录方式，并可接入 GitHub、Google、Microsoft 与 Atmosphere。',
    blocks: [
      {
        type: 'p',
        text: 'EmDash 默认使用 Passkey 认证，凭据基于 WebAuthn 生成并保存在设备或密码管理器中，登录时无需传输密码。GitHub、Google、Microsoft 为内置的可插拔登录方式，Atmosphere 通过独立包提供，同一接口也允许其他提供方接入。Cloudflare 部署还可使用 Cloudflare Access 作为独立认证模式。',
      },
      {
        type: 'ul',
        items: [
          '抗钓鱼：凭据绑定站点域名，无法在仿冒站点使用。',
          '跨设备同步：兼容 iCloud Keychain、Google Password Manager、1Password 等。',
          '免密码：通过生物识别或 PIN 一步完成登录，不存在密码泄露问题。',
          '可叠加：启用第三方提供方后 Passkey 仍然有效，二者不是互斥关系。',
        ],
      },
      {
        type: 'h2',
        text: '配置登录提供方',
      },
      {
        type: 'code',
        lang: 'js',
        title: 'astro.config.mjs',
        code: `import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import { github } from "emdash/auth/providers/github";
import { google } from "emdash/auth/providers/google";
import { atproto } from "@emdash-cms/auth-atproto";

export default defineConfig({
  integrations: [
    emdash({
      authProviders: [github(), google(), atproto()],
    }),
  ],
});`,
      },
      {
        type: 'table',
        headers: ['提供方', '环境变量', '回调地址'],
        rows: [
          ['GitHub', 'EMDASH_OAUTH_GITHUB_CLIENT_ID / _SECRET', '/_emdash/api/auth/oauth/github/callback'],
          ['Google', 'EMDASH_OAUTH_GOOGLE_CLIENT_ID / _SECRET', '/_emdash/api/auth/oauth/google/callback'],
          ['Microsoft', 'EMDASH_OAUTH_MICROSOFT_CLIENT_ID / _SECRET / _TENANT_ID', '/_emdash/api/auth/oauth/microsoft/callback'],
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: '站点地址与回调',
        text: '若配置了 siteUrl、EMDASH_SITE_URL 或 SITE_URL，务必从该主机名发起 OAuth 登录。提供方会跳回 siteUrl，从 www 前缀或 workers.dev 地址发起的登录可能以 OAuth session expired or invalid 失败。魔法链接为一次性，15 分钟内有效。',
      },
      {
        type: 'note',
        tone: 'info',
        title: 'Microsoft 邮箱验证与 Cookie',
        text: 'Microsoft 不验证其报告的邮箱地址，目录管理员可以修改它；只在信任所有可登录目录时设置 `emailVerified: true`。使用与已有 EmDash 用户邮箱匹配的账号登录也会把该用户的邮箱标记为已验证，因此 EmDash 会向其发送通知邮件。生产构建中 EmDash 会把会话 cookie 命名为 `__Host-astro-session`（只在 HTTPS 下生效，带 `Secure`、`Path=/` 且无 `Domain`），`astro dev` 下保持 Astro 默认名 `astro-session`；若 Astro 配置自定义了 `session.cookie` 的名称、`domain`、非 `/` 的 `path` 或 `secure: false`，则按配置保留。其他用于登录和安装流程、预览链接的 cookie 在 HTTPS 下也会加 `__Host-` 前缀。',
      },
    ],
  },
  {
    slug: 'email',
    title: '邮件配置',
    description: '为魔法链接、邀请和账号恢复配置开发与生产环境的邮件投递。',
    blocks: [
      {
        type: 'p',
        text: 'EmDash 使用邮件完成魔法链接登录、用户邀请、账号恢复和编辑评论通知。同一时间只有一个启用的提供方负责全部外发邮件；没有提供方时相关功能不可用，邀请链接只能在 Users 页面手动复制。Settings > Email 会显示当前提供方，并提供发送测试邮件的按钮。',
      },
      {
        type: 'ul',
        items: [
          '开发环境：astro dev 会自动启用内置 console 提供方，把邮件记录到终端并保留最近 100 封，可通过 GET /_emdash/api/dev/emails 查看。',
          '生产环境 SMTP：EmDash 内置 SMTP 传输，支持 AUTH PLAIN 与 AUTH LOGIN，要求先建立 TLS，拒绝 25 端口。',
          '提供方插件：Cloudflare 可使用 @emdash-cms/cloudflare/plugins 的 cloudflareEmail()，Node 等平台可使用社区维护的 emdash-smtp。',
        ],
      },
      {
        type: 'table',
        headers: ['变量', '示例', '说明'],
        rows: [
          ['EMAIL_SMTP_HOST', 'smtp.example.com', '必填'],
          ['EMAIL_SMTP_PORT', '587', '可选，默认 587；465 使用隐式 TLS'],
          ['EMAIL_SMTP_USER', 'you@example.com', '必填，SMTP 登录名'],
          ['EMAIL_SMTP_PASS', 'your-smtp-password', '必填，作为密钥保存'],
          ['EMAIL_SMTP_FROM_EMAIL', 'noreply@example.com', '可选发件地址，优先于 EMAIL_SMTP_FROM'],
          ['EMAIL_SMTP_REPLY_TO', 'hello@example.com', '可选回复地址'],
        ],
      },
      {
        type: 'code',
        lang: 'dotenv',
        title: '.env',
        code: `EMAIL_SMTP_HOST="smtp.example.com"
EMAIL_SMTP_PORT="587"
EMAIL_SMTP_USER="you@example.com"
EMAIL_SMTP_PASS="your-smtp-password"
EMAIL_SMTP_FROM_NAME="My Site"
EMAIL_SMTP_FROM_EMAIL="noreply@example.com"
EMAIL_SMTP_REPLY_TO="hello@example.com"`,
      },
      {
        type: 'h2',
        text: '常见问题排查',
      },
      {
        type: 'ul',
        items: [
          '提示 No email provider is configured：没有启用的提供方，配置 SMTP 或启用插件后在 Settings > Email 选中并保存。',
          '开发可用、生产失败：开发环境走 console 提供方，会掩盖生产环境缺少配置的问题，部署后需重新检查。',
          '邮件进入垃圾箱：在邮件服务商侧为发信域名配置 SPF、DKIM 与 DMARC，这不是 EmDash 的设置项。',
          'SMTP 登录名不是邮箱地址时，必须设置 EMAIL_SMTP_FROM_EMAIL 或 EMAIL_SMTP_FROM，否则会报 Invalid sender address。',
        ],
      },
    ],
  },
  {
    slug: 'atmosphere-auth',
    title: 'Atmosphere 登录',
    description: '使用 Atmosphere 账号登录 EmDash，即 Bluesky 与 AT Protocol 生态中的用户自有身份。',
    blocks: [
      {
        type: 'p',
        text: '@emdash-cms/auth-atproto 包为 EmDash 增加 Atmosphere 账号登录。用户输入自己的 handle（例如 alice.bsky.social），在所属提供方完成认证，EmDash 不会接触密码。该提供方是公开 OAuth 客户端，会在 /.well-known/atproto-client-metadata.json 暴露自己的元数据，无需申请客户端密钥。',
      },
      {
        type: 'ul',
        items: [
          '贡献者本身已经拥有 Atmosphere 账号，希望复用统一身份。',
          '需要按组织域名（例如 *.yourcompany.com）放开访问，又不想维护 OAuth 应用和邀请。',
          '系统本身属于 Atmosphere 生态，希望登录方式与整体身份体系一致。',
        ],
      },
      {
        type: 'code',
        lang: 'bash',
        title: 'Terminal',
        code: `pnpm add @emdash-cms/auth-atproto`,
      },
      {
        type: 'code',
        lang: 'js',
        title: 'astro.config.mjs',
        code: `import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import { atproto } from "@emdash-cms/auth-atproto";

export default defineConfig({
  server: {
    host: "127.0.0.1",
  },
  integrations: [
    emdash({
      authProviders: [
        atproto({
          allowedHandles: ["*.example.com"],
          defaultRole: 30,
        }),
      ],
    }),
  ],
});`,
      },
      {
        type: 'table',
        headers: ['选项', '类型', '默认值', '说明'],
        rows: [
          ['allowedDIDs', 'string[]', '无', '精确匹配的 DID 白名单'],
          ['allowedHandles', 'string[]', '无', 'handle 白名单，支持前置通配符 *.example.com'],
          ['defaultRole', 'number', '10（Subscriber）', '首位用户固定为 Admin，其余按此角色'],
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: '本地开发必须使用 127.0.0.1',
        text: 'AT Protocol OAuth 要求回环重定向使用 IP 字面量而非 localhost。把 Astro 的 server.host 设为 127.0.0.1，并访问 http://127.0.0.1:4321/_emdash/admin；若停留在 localhost，回调后落在 127.0.0.1 会丢失会话 cookie 并跳回登录页。',
      },
      {
        type: 'ul',
        items: [
          '两个白名单都留空时只允许首位用户注册，之后的新账号会收到 signup_not_allowed。',
          '配置白名单后，每次登录都必须匹配，已有用户被移出列表后也无法登录。',
          'handle 匹配会独立校验 DNS TXT 记录或 /.well-known/atproto-did，防止提供方伪造域名。',
          '生产环境需保证站点在公网 HTTPS 可达，反向代理终止 TLS 时应显式设置 siteUrl，否则元数据与回调地址不匹配。',
        ],
      },
    ],
  },
  {
    slug: 'ai-tools',
    title: 'AI 工具',
    description: '通过内置 MCP 服务器把 Claude、ChatGPT 等 AI 助手连接到站点内容。',
    blocks: [
      {
        type: 'p',
        text: 'EmDash 内置 Model Context Protocol（MCP）服务器，默认挂载在 /_emdash/api/mcp。它可以接受 OAuth 或个人访问令牌，仅凭管理员浏览器会话不能完成 MCP 认证。连接后可以用自然语言草拟文章、更新页面、管理媒体和检索内容。',
      },
      {
        type: 'ul',
        items: [
          '内容：浏览、读取、创建、编辑、发布与定时、丢弃草稿、查看版本差异、管理翻译。',
          '媒体：列举、查看详情、以 base64 上传、确认签名上传、修改 alt 文本、删除文件。',
          '分类与菜单：创建、重命名、移动或删除术语，查看与替换菜单项。',
          '站点设置与架构：读取或更新站点信息，仅在具备 Admin 权限时修改集合与字段。',
        ],
      },
      {
        type: 'code',
        lang: 'bash',
        title: 'Terminal',
        code: `codex mcp add emdash-site --url https://example.com/_emdash/api/mcp
codex mcp login emdash-site`,
      },
      {
        type: 'table',
        headers: ['角色', 'AI 可执行的操作'],
        rows: [
          ['Admin', '全部操作，包括修改 schema 与站点设置'],
          ['Editor', '管理全部内容、媒体、署名、分类与菜单，查看 schema 并读取设置'],
          ['Author', '创建内容，编辑并发布自己拥有的内容，上传并管理自己的媒体'],
          ['Contributor', '创建与编辑自己的草稿，上传媒体，不能发布'],
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: 'Schema 变更需谨慎',
        text: '修改集合与字段会改变数据库结构，并可能删除已存储的字段数据，因此要求 Admin 权限。令牌范围或用户角色任一不足时，EmDash 会拒绝该工具调用，客户端无法绕过。',
      },
      {
        type: 'ul',
        items: [
          '创建内容时明确集合，例如说“创建一篇博客文章”而不是“创建一篇文章”。',
          '编辑前先询问集合有哪些字段，避免写入不存在的字段。',
          '让 AI 先创建草稿，在后台审阅后再发布；发布前可用对比查看线上与草稿差异。',
          '需要关闭 MCP 时，在 Astro 配置中设置 mcp: false。',
        ],
      },
    ],
  },
  {
    slug: 'x402-payments',
    title: 'x402 支付',
    description: '为服务端渲染的 Astro 路由启用 x402 按次支付。',
    blocks: [
      {
        type: 'p',
        text: '@emdash-cms/x402 为服务端渲染的 Astro 站点加入 x402 支付协议支持。它是独立的 Astro 集成，不依赖 EmDash 也能工作；站点同时使用 EmDash 时，可以由内容字段提供每个条目的价格。客户端未付费请求受保护资源时，服务端返回 402 Payment Required 和机器可读的支付说明。',
      },
      {
        type: 'code',
        lang: 'js',
        title: 'astro.config.mjs',
        code: `import { defineConfig } from "astro/config";
import { x402 } from "@emdash-cms/x402";

export default defineConfig({
  integrations: [
    x402({
      payTo: "0xYourWalletAddress",
      network: "eip155:8453",
      defaultPrice: "$0.01",
    }),
  ],
});`,
      },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/posts/[...slug].astro',
        code: `---
const { x402 } = Astro.locals;

const result = await x402.enforce(Astro.request, {
  price: "$0.05",
  description: "Premium article",
});

if (result instanceof Response) return result;

x402.applyHeaders(result, Astro.response);
---
<article>
  <h1>Premium content</h1>
</article>`,
      },
      {
        type: 'table',
        headers: ['选项', '默认值', '说明'],
        rows: [
          ['payTo', '必填', '收款钱包地址'],
          ['network', '必填', 'CAIP-2 网络标识，例如 eip155:8453（Base 主网）'],
          ['defaultPrice', '无', '默认价格，可按页面覆盖'],
          ['facilitatorUrl', 'https://x402.org/facilitator', '支付 facilitator 地址'],
          ['botOnly', 'false', '仅对机器人强制付费'],
          ['botScoreThreshold', '30', '机器人评分阈值，越低越像机器人'],
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: 'hasPayment 只用于展示',
        text: 'hasPayment() 只检查请求是否带有支付头，不验证也不结算，攻击者可以伪造该头。返回付费内容前必须调用 enforce()。botOnly 模式依赖 Cloudflare Workers 和 Bot Management，缺少机器人数据时按人类处理并跳过收费。',
      },
      {
        type: 'ul',
        items: [
          'enforce() 先查找 payment-signature 头，缺失时返回 402 及 PAYMENT-REQUIRED 说明。',
          '存在匹配支付时，由配置的 facilitator 完成验证与结算。',
          '成功后调用 applyHeaders()，把 facilitator 的 PAYMENT-RESPONSE 证明写入页面响应。',
          '需要按条目定价时，在集合中加一个 number 字段，并在请求时读取 entry.data.price。',
        ],
      },
    ],
  },
  {
    slug: 'preview',
    title: '预览模式',
    description: '通过带签名的限时链接，在发布前安全地预览草稿内容。',
    blocks: [
      {
        type: 'p',
        text: 'EmDash 的预览系统让编辑者通过安全的限时 URL 查看未发布内容。预览链接使用 HMAC-SHA256 签名令牌，可以分享给审阅者，而不会暴露全部草稿。中间件在渲染前校验令牌，并记录它授权的内容条目，getEmDashEntry() 会自动读取该请求上下文。',
      },
      {
        type: 'ul',
        items: [
          '后台为草稿生成预览 URL，URL 中的 _preview 查询参数携带过期时间。',
          '中间件校验签名并绑定具体条目，其他集合或条目的令牌不会授予当前页面草稿权限。',
          '同一套模板在有有效预览链接时返回草稿，普通请求则返回已发布版本。',
          '首次使用会自动生成按站点保存的预览密钥，多数场景无需配置。',
        ],
      },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/posts/[...slug].astro',
        code: `---
import { getEmDashEntry } from "emdash";

const { entry, isPreview, error } = await getEmDashEntry(
  "posts",
  Astro.params.slug,
);

if (error) throw error;
if (!entry) return Astro.rewrite("/404");
---

{isPreview && (
  <div class="preview-banner">当前为预览版本</div>
)}

<article>
  <h1>{entry.data.title}</h1>
</article>`,
      },
      {
        type: 'code',
        lang: 'ts',
        title: '生成预览链接',
        code: `import { getPreviewUrl } from "emdash";

const secret = process.env.EMDASH_PREVIEW_SECRET;
if (!secret) throw new Error("EMDASH_PREVIEW_SECRET is required");

const previewUrl = await getPreviewUrl({
  collection: "posts",
  id: "my-draft-post",
  secret,
  expiresIn: "1h",
});`,
      },
      {
        type: 'note',
        tone: 'warn',
        title: '密钥与有效期',
        text: 'EMDASH_PREVIEW_SECRET 必须保密，持有者可以为任意内容生成有效令牌。设置后会覆盖数据库中自动生成的密钥。链接一经签发无法单独撤销，只能在过期前持续有效；后台接口允许的最长有效期为 7 天。',
      },
      {
        type: 'note',
        tone: 'info',
        title: '需要固定密钥的场景',
        text: '当多个进程需要共享密钥、出于审计要求固定密钥，或在从备份恢复后迁移到已知值时，才需要显式设置环境变量。模板中可通过返回的 isPreview 标志显示预览提示条。',
      },
    ],
  },
  {
    slug: 'backups',
    title: '备份',
    description: '为数据库、媒体和密钥建立可验证、可恢复的备份。',
    blocks: [
      {
        type: 'p',
        text: '恢复点必须能还原完整数据库。EmDash 的 JSON 备份适合检查和自定义工具，但 EmDash 无法用它恢复。执行数据库迁移或破坏性操作前，应准备原始数据库备份或时间点恢复能力。媒体二进制文件要单独备份；若站点使用加密的插件设置，还要把完整的 EMDASH_ENCRYPTION_KEY 轮换列表保存到独立的密钥管理备份中。',
      },
      {
        type: 'table',
        headers: ['数据库', '恢复方式'],
        rows: [
          ['Cloudflare D1', '记录 Time Travel bookmark；保留期不足时另做异地 SQL 导出'],
          ['SQLite / 本地 libSQL', '使用 SQLite 在线备份命令，并对副本做完整性检查'],
          ['PostgreSQL', '使用服务商的时间点恢复，或用 pg_dump 生成自定义格式归档'],
          ['Hyperdrive', '直连 PostgreSQL 源库备份，Worker 绑定不能作为备份连接'],
          ['Turso 托管 libSQL', '使用 Turso 时间点恢复，或导出 SQL 排练恢复'],
        ],
      },
      {
        type: 'code',
        lang: 'bash',
        title: 'SQLite 在线备份与校验',
        code: `sqlite3 emdash.db ".backup backup.db"
sqlite3 backup.db "PRAGMA integrity_check"`,
      },
      {
        type: 'code',
        lang: 'bash',
        title: 'PostgreSQL 备份与恢复',
        code: `pg_dump --format=custom --file=emdash.dump "$DATABASE_URL"
pg_restore --list emdash.dump > emdash.dump.list
pg_restore --exit-on-error --no-owner \\
  --dbname="$RECOVERY_DATABASE_URL" emdash.dump`,
      },
      {
        type: 'code',
        lang: 'bash',
        title: '对象存储媒体备份（R2 示例）',
        code: `aws s3 sync s3://emdash-media ./emdash-media-backup \\
  --endpoint-url https://<account-id>.r2.cloudflarestorage.com`,
      },
      {
        type: 'ul',
        items: [
          '先恢复匹配的应用版本与数据库，再恢复媒体和密钥，最后才重新放行流量。',
          '恢复后验证登录、内容读取、schema、一个加密插件设置以及一次写入。',
          'D1 的 Time Travel 目前免费计划保留 7 天、付费计划保留 30 天，超出窗口需依靠异地导出。',
          'R2 或 S3 应使用只读凭据做例行备份，并恢复到空的恢复桶，而不是覆盖生产桶。',
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: 'JSON 备份不能用于恢复',
        text: 'JSON 备份包含内容、集合定义、分类、菜单、SEO 记录和部分站点设置，但不含用户、会话、插件数据、评论、重定向和媒体文件。EmDash 没有可还原该格式的后台操作、API 或 CLI，请不要把它当作迁移前的恢复点。',
      },
    ],
  },
  {
    slug: 'site-transfer',
    title: '站点迁移',
    description: '把站点导出为站点包，导入到一个全新的空站点，并用回执验证结果。',
    blocks: [
      {
        type: 'p',
        text: '站点包是 EmDash 站点内容模型、内容、编辑历史、站点呈现、设置和媒体文件的可移植副本。可以把站点迁移到另一套 EmDash 部署，包括使用不同数据库的部署。导入只写入内容区为空的站点，EmDash 会先整体校验包，再分小步可恢复地执行，最后回读比对并签发回执。站点包不含用户、凭据和密钥，但包含全部条目与评论（含作者和评论者邮箱），应按数据库备份的敏感级别保管。',
      },
      {
        type: 'table',
        headers: ['机制', '用途', '可导入', '媒体', '用户与密钥'],
        rows: [
          ['Seed 文件', '初始化内容模型和示例内容', '支持 seed 语义', '否', '否'],
          ['预览快照', '填充隔离的预览渲染', '仅预览', '否', '否'],
          ['JSON 备份', '检查部分数据库形态状态', '否', '否', '否'],
          ['原始数据库与媒体备份', '恢复同一部署', '同类型数据库', '单独复制', '是'],
          ['站点包', '迁移到另一个 EmDash 站点', '导入空站点', '是', '仅作者姓名与邮箱'],
        ],
      },
      {
        type: 'h2',
        text: '导出',
      },
      {
        type: 'code',
        lang: 'bash',
        title: 'Terminal',
        code: `npx emdash login --url https://example.com
npx emdash site export --url https://example.com --output site.emdash`,
      },
      {
        type: 'h2',
        text: '导入',
      },
      {
        type: 'code',
        lang: 'bash',
        title: 'Terminal',
        code: `npx emdash login --url https://new.example.com
npx emdash site import site.emdash --url https://new.example.com --analyze

npx emdash site import site.emdash --url https://new.example.com \\
  --plan sha256:3f1c... --confirm`,
      },
      {
        type: 'ul',
        items: [
          '先为源站数据库和对象存储做完整备份，并单独保存 EMDASH_ENCRYPTION_KEY 轮换列表；这些不会进入站点包。',
          '在新环境准备空站点，配置 storage、所需的 locale 和足够的 maxUploadSize，再通过 npx emdash login 认证。',
          '上传并分析站点包，逐条处理 blocker 与 warning，并按邮箱或 ID 把作者映射到目标用户。',
          '用审阅过的 plan digest 执行导入；媒体会在这一阶段写入目标存储，数据库记录随后分阶段写入。',
          '导入完成后重建搜索索引与缓存，并核对回执中的 verification 为 verified。',
          'seed 文件只用于初始化内容模型和示例内容，不含媒体和用户，不能替代站点包迁移。',
          '每次 `advance` 调用按查询、字节数和耗时预算执行一个步骤：5 秒后停止启动新工作并保存进度；已运行的单元会先完成。这些预算不保证单个单元满足平台 CPU 限制，Cloudflare 上应使用 Workers Paid 并为传输配置 CPU 限制。',
          '在 Cloudflare 上运行站点导入导出需要 Workers Paid 计划；可用 `worker.limits.cpuMs` 提高 CPU 限制。',
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: '目标站点要求',
        text: '目标站点必须没有任何条目、修订、媒体、评论、重定向、关联和初始化后新建的集合或区块类型；任何一项残留都会触发 target_not_empty。导入期间站点不会被隐藏，访客可能看到部分数据，因此在拿到验证回执前应保持目标站点不可公开访问。',
      },
    ],
  },
  {
    slug: 'internationalization',
    title: '国际化',
    description: '使用 Astro i18n 路由实现多语言内容的独立发布、slug 与回退。',
    blocks: [
      {
        type: 'p',
        text: 'EmDash 与 Astro 内置的 i18n 路由集成：Astro 负责 URL 路由和语言检测，EmDash 负责翻译内容的存储与读取。每个翻译都是独立的内容条目，拥有自己的 slug、状态和修订历史，因此法语版本可以是草稿，而英语版本已经发布。',
      },
      {
        type: 'code',
        lang: 'js',
        title: 'astro.config.mjs',
        code: `import { defineConfig } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

export default defineConfig({
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fr", "es"],
    fallback: { fr: "en", es: "en" },
  },
  integrations: [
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
        type: 'ul',
        items: [
          '逐语言存储：每个翻译是数据库中的独立行，拥有自己的 ID、slug 与 status。',
          '共享分组：同一内容的各语言行通过 translation_group 关联，便于构建语言切换。',
          '独立发布：各语言可以分别发布、定时或保留草稿，互不影响。',
          '列表查询只返回请求语言的结果，单条查询才会沿 fallback 链回退。',
        ],
      },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/[...slug].astro',
        code: `---
import { decodeSlug, getEmDashEntry } from "emdash";

const slug = decodeSlug(Astro.params.slug);
if (!slug) return Astro.rewrite("/404");

const { entry: post, error } = await getEmDashEntry("posts", slug, {
  locale: Astro.currentLocale,
});

if (error) throw error;
if (!post) return Astro.rewrite("/404");
---
<article>
  <h1>{post.data.title}</h1>
</article>`,
      },
      {
        type: 'code',
        lang: 'astro',
        title: '语言切换组件',
        code: `---
import { getTranslations } from "emdash";
import { getRelativeLocaleUrl } from "astro:i18n";

const { collection, entryId } = Astro.props;
const { translations } = await getTranslations(collection, entryId);
const published = translations.filter((item) => item.status === "published");
---

<nav aria-label="Language">
  <ul>
    {published.map((item) => (
      <li>
        <a href={getRelativeLocaleUrl(item.locale, "/blog/" + item.slug)}>
          {item.locale.toUpperCase()}
        </a>
      </li>
    ))}
  </ul>
</nav>`,
      },
      {
        type: 'note',
        tone: 'warn',
        title: '不要给默认语言加前缀',
        text: '任何给默认语言加前缀的 Astro 路由策略都会破坏 EmDash 后台，包括 routing.prefixDefaultLocale 为 true 和 prefix-always。这类策略会让 /_emdash/admin 及其设置、登录和内容页面返回 404。请使用默认的 prefix-other-locales；若公开 URL 必须带默认语言前缀，应在站点前面加重定向或重写。',
      },
      {
        type: 'ul',
        items: [
          'entry.id 是带语言前缀的 slug，适用于站点根路径直出，例如 /${entry.id}。',
          'entry.data.slug 是不含语言的 slug，适用于路由已补语言段或传给 getEmDashEntry() 时。',
          'entry.data.id 是数据库 ID，用于 getTranslations()、getEntryTerms() 等按存储行操作的接口。',
        ],
      },
    ],
  },
]
