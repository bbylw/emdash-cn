import type { DocSection } from '../types'

export const guidesSections1: DocSection[] = [
  {
    slug: 'create-a-blog',
    title: '创建博客',
    description: '使用官方博客模板搭建 Astro 站点，并追踪一篇文章从创建到发布的完整链路。',
    blocks: [
      {
        type: 'p',
        text: 'EmDash 博客模板提供可直接运行的 Astro 站点，内置文章、页面、作者、分类、标签、搜索、评论、小组件与 RSS。本节以 Cloudflare 版本为例，创建项目、发布第一篇文章，并说明模板代码如何读取它。开始前需要 Node.js 22.23.4 或更高版本与 pnpm；启动开发服务器后打开终端输出的本地地址，再进入 /_emdash/admin 完成初始化，seed 数据会创建内容模型与示例内容。',
      },
      { type: 'h2', text: '创建并启动项目' },
      {
        type: 'code',
        lang: 'bash',
        title: '终端',
        code: `npm create emdash@latest my-blog -- --template cloudflare:blog --pm pnpm --yes
cd my-blog
pnpm dev`,
      },
      { type: 'h2', text: '内容模型' },
      {
        type: 'table',
        headers: ['字段', '作用'],
        rows: [
          ['title', '文章标题，必填'],
          ['featured_image', '文章配图，可选'],
          ['content', 'Portable Text 正文'],
          ['excerpt', '列表与元数据回退时使用的摘要'],
        ],
      },
      { type: 'h2', text: '查询并渲染文章' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/posts/[slug].astro（节选）',
        code: `---
import { decodeSlug, getEmDashEntry } from "emdash";
import { Image, PortableText } from "emdash/ui";

const slug = decodeSlug(Astro.params.slug);
if (!slug) return Astro.rewrite("/404");

const { entry: post, error } = await getEmDashEntry("posts", slug);
if (error) throw error;
if (!post) return Astro.rewrite("/404");
---

<article>
  {post.data.featured_image && <Image image={post.data.featured_image} priority />}
  <h1>{post.data.title}</h1>
  <PortableText value={post.data.content} />
</article>`,
      },
      {
        type: 'note',
        tone: 'info',
        title: '提示',
        text: '模板在 astro.config.mjs 中设置 output: "server"，查询在每次请求时执行。src/live.config.ts 通过 defineLiveCollection({ loader: emdashLoader() }) 注册 _emdash 集合，getEmDashCollection() 与 getEmDashEntry() 才能读取数据库内容。教程中创建的文章只保存在本地开发数据库，部署不会把它们复制到生产环境；使用 --template node:blog 可得到 SQLite 版本。',
      },
    ],
  },
  {
    slug: 'working-with-content',
    title: '内容编辑',
    description: '在管理后台创建、编辑、发布、排期与恢复内容，并区分草稿与线上版本。',
    blocks: [
      {
        type: 'p',
        text: 'EmDash 编辑器把草稿修改与访客看到的版本分开，保存和发布是两个不同动作。首次保存创建草稿并生成永久编辑地址，之后每次自动保存都只更新草稿，直到编辑者确认发布。',
      },
      { type: 'h2', text: '创建与发布条目' },
      {
        type: 'ul',
        items: [
          '在集合页面选择 Add New，填写必填字段；标题字段会自动建议 slug，发布前可修改。',
          '选择 Save draft 创建草稿，随后可用 Preview 检查渲染结果。',
          '选择 Publish now 并确认，草稿才会成为公开查询返回的版本。',
          '集合列表支持按状态、作者、署名、日期与语言筛选，也支持批量发布、退回草稿和移入 Trash。',
        ],
      },
      { type: 'h2', text: '富文本与区块编辑' },
      {
        type: 'ul',
        items: [
          'Portable Text 字段支持标题、段落、引用、列表、链接、图片、视频、画廊、代码块、表格、HTML 区块与可复用 Section。',
          '在段落旁选择添加区块，或输入 / 后按名称搜索区块。',
          'HTML 区块可选 isolated 沙箱 iframe 或 inline 内联；isolated 模式无法读取站点 cookie、存储与样式。',
          'iframe 区块只接受 https 地址，YouTube 与 Vimeo 链接会自动转换为播放器。',
          '拖拽或粘贴图片、视频会先上传到媒体库，默认单文件上限为 50 MB，可通过 maxUploadSize 调整。',
        ],
      },
      { type: 'h2', text: '自动保存与协同编辑' },
      {
        type: 'code',
        lang: 'typescript',
        title: 'astro.config.mjs',
        code: `import { defineConfig } from "astro/config";
import { sqlite } from "emdash/db";
import emdash from "emdash/astro";

export default defineConfig({
  integrations: [
    emdash({
      database: sqlite({ url: "file:./data.db" }),
      // 多人在同一草稿上实时协作，默认关闭
      coEditing: true,
    }),
  ],
});`,
      },
      {
        type: 'note',
        tone: 'warn',
        title: '注意',
        text: '自动保存在停止输入约 2 秒后触发。已发布条目保存后只更新草稿，必须选择 Publish changes 才替换线上版本；slug 修改同样要发布后生效。排期在 Node.js 上由每分钟扫描执行，Cloudflare Workers 需要配置 Cron Trigger。离线编辑仅存在于当前浏览器标签页，关闭页面会丢失。',
      },
    ],
  },
  {
    slug: 'querying-content',
    title: '查询内容',
    description: '在服务端渲染的 Astro 页面中查询、过滤、排序、分页并渲染 EmDash 内容。',
    blocks: [
      {
        type: 'p',
        text: '页面在请求时通过 getEmDashCollection() 读取列表、通过 getEmDashEntry() 按 slug 或稳定内容 ID 读取单条内容。两者都以数据形式返回 error，页面可自行决定抛出错误、返回 404 或继续渲染。公开查询默认只返回 status: "published" 的条目。',
      },
      { type: 'h2', text: '查询集合' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/posts/index.astro',
        code: `---
import { getEmDashCollection } from "emdash";

const { entries: posts, error, cacheHint } = await getEmDashCollection("posts", {
  orderBy: { published_at: "desc" },
  limit: 7,
});

if (error) throw error;
if (Astro.cache?.enabled) Astro.cache.set(cacheHint);
---

<ul>
  {posts.map((post) => (
    <li><a href={"/posts/" + post.id}>{post.data.title}</a></li>
  ))}
</ul>`,
      },
      {
        type: 'ul',
        items: [
          'entries 在无匹配或查询失败时为空数组；error 只在查询失败时设置。',
          'cacheHint 携带 Astro 缓存需要的失效标签，启用缓存时传给 Astro.cache.set()。',
          'nextCursor 与 hasMore 用于判断是否还有下一页。',
          'entry.id 是面向 URL 的标识（通常为 slug，含语言前缀），用于拼接链接；entry.data.id 是稳定内容 ID，用于分类法、关联与 API。',
        ],
      },
      { type: 'h2', text: '过滤、排序与分页' },
      {
        type: 'code',
        lang: 'typescript',
        title: '查询选项',
        code: `const { entries } = await getEmDashCollection("posts", {
  where: {
    category: "news",
    series: "engineering",
  },
  orderBy: {
    published_at: "desc",
    title: "asc",
  },
  limit: 10,
  offset: 20,
});

// 游标分页与偏移分页是两种模型，不能在同一个查询里混用
const nextPage = await getEmDashCollection("posts", {
  limit: 10,
  cursor: nextCursor,
  orderBy: { published_at: "desc" },
});`,
      },
      {
        type: 'note',
        tone: 'info',
        title: '查询要点',
        text: 'where 中分类法名称匹配术语 slug，其他键匹配集合字段，多个键按 AND 组合，同一键传入数组表示任一匹配。orderBy 必须使用数据库字段名，例如 published_at、created_at，而不是返回数据中的 publishedAt。status 接受 "published"、"draft" 或 "archived"，公开路由不应请求 draft。分页时保持排序不变，游标分页把 nextCursor 原样传回。',
      },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/posts/[slug].astro',
        code: `---
import { decodeSlug, getEmDashEntry } from "emdash";
import { Image, PortableText } from "emdash/ui";

const slug = decodeSlug(Astro.params.slug);
if (!slug) return Astro.rewrite("/404");

const { entry: post, error, isPreview, cacheHint } = await getEmDashEntry("posts", slug);
if (error) throw error;
if (Astro.cache?.enabled) Astro.cache.set(cacheHint);
if (!post) return Astro.rewrite("/404");
---

{isPreview && <p>这是一份尚未发布的预览。</p>}

<article>
  {post.data.featured_image && <Image image={post.data.featured_image} priority />}
  <h1>{post.data.title}</h1>
  <PortableText value={post.data.content} />
</article>`,
      },
    ],
  },
  {
    slug: 'media-library',
    title: '媒体库',
    description: '上传、整理、选择、编辑与追踪可复用媒体，并在模板中正确渲染图片和文件。',
    blocks: [
      {
        type: 'p',
        text: '媒体库保存可复用的图片、文档、视频与音频。编辑者上传一次后，就能在图片字段、文件字段、画廊字段与 Portable Text 中重复选择，并查看哪些内容条目引用了本地媒体。',
      },
      { type: 'h2', text: '上传与格式限制' },
      {
        type: 'ul',
        items: [
          '默认接受 PNG、JPEG、GIF、WebP、AVIF、BMP 图片，MP4、WebM、QuickTime 视频，MP3、WAV、Ogg 音频以及 PDF 文档。',
          '默认排除 SVG，因为 SVG 可能包含活动内容；字段可以单独声明更窄的 MIME 类型列表。',
          '单文件默认上限为 50 MB，可在 astro.config.mjs 中通过 maxUploadSize 调整。',
          '上传队列会显示 Queued、Uploading、Complete 或 Upload failed，失败项可重试或移除。',
        ],
      },
      { type: 'h2', text: '在模板中渲染图片' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/posts/[slug].astro（节选）',
        code: `---
import { getEmDashEntry } from "emdash";
import { Image } from "emdash/ui";

const { entry: post, error } = await getEmDashEntry("posts", Astro.params.slug);
if (error) throw error;
if (!post) return Astro.rewrite("/404");
---

{post.data.featured_image && (
  <Image
    image={post.data.featured_image}
    width={1200}
    height={675}
    formats={["avif", "webp"]}
    priority
  />
)}`,
      },
      { type: 'h2', text: '渲染文件与安全删除' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/videos/[slug].astro（节选）',
        code: `---
import { getEmDashEntry } from "emdash";

const { entry, error } = await getEmDashEntry("videos", Astro.params.slug);
if (error) throw error;
if (!entry) return Astro.rewrite("/404");

const file = entry.data.video;
const storageKey = typeof file?.meta?.storageKey === "string" ? file.meta.storageKey : undefined;
const url = storageKey
  ? Astro.locals.emdash?.getPublicMediaUrl?.(storageKey)
  : file?.provider === "external"
    ? file.src
    : file?.url;
---

{url && <video src={url} controls preload="metadata" />}`,
      },
      {
        type: 'ul',
        items: [
          '图片字段返回媒体值而不是普通 URL，应交给 Image 组件处理尺寸、焦点、响应式变体与占位图。',
          '文件值没有现成 URL：优先用 meta.storageKey 调用 Astro.locals.emdash.getPublicMediaUrl()，外部提供商的值使用 src。',
          'priority 只用于首屏主图，其他图片保持默认懒加载。',
          '删除媒体没有 Trash 且不可撤销，也不会改写内容引用；删除前检查 Used in 并更新仍在使用该地址的模板或数据。',
        ],
      },
      { type: 'h2', text: '恢复被中断的用量修复' },
      {
        type: 'ul',
        items: [
          '批量修复失败、返回 `partial`，或在条目工作排空后覆盖状态仍为 `running` 时，让增量维护完成索引；媒体用量追踪必须已启用。',
          '停止反复重试批量修复：新尝试会重置恢复等待，并可能让维护从第一个条目重新扫描。',
          '保持 **Settings → Media usage tracking** 打开可推进维护；计划维护也能推进，在 Cloudflare 上需确认 Cron Trigger 与 scheduled 处理器已配置。',
          '若修复中断后集合停在 `running`，从该集合最后一次批量修复开始时间起等待至少 15 分钟，维护即可接管并跨请求继续重建索引。',
          '脚本恢复：拥有 `admin` 范围 token 的管理员可调用 `POST /_emdash/api/admin/media-usage/progress`（带 `Authorization: Bearer $EMDASH_TOKEN` 与 `X-EmDash-Request: 1`）。读取响应的 `data.nextRequestInMs`：`0` 立即继续，`30000` 等待 30 秒，`null` 停止；`data.progress.status: "ready"` 表示完成，`needs_attention` 需要排查。`GET` 同一路径只读进度，不推进。',
          'Workers Free 的修复仍可能因 `MEDIA_USAGE_REPAIR_ERROR` 失败，调大 `limits.subrequests` 不是恢复手段。',
        ],
      },
    ],
  },
  {
    slug: 'dark-mode',
    title: '深色模式',
          description: '遵循访客配色方案，为图片字段、重复器、富文本和插件区块配置深色变体，并用 Image 与 PortableText 组件输出对应图片。',
      blocks: [
        {
          type: 'p',
          text: '站点可以用两种方式决定明暗：跟随访客的系统偏好，或保存访客的显式选择。EmDash 组件通过 html 元素上的同一约定读取这两种信号。图片可以在图片字段、重复器行、Portable Text 富文本和插件区块中携带深色模式变体，Image 与 PortableText 组件会显示与访客配色匹配的图片。',
        },
      { type: 'h2', text: '主题约定' },
      {
        type: 'ul',
        items: [
          'html 上的 dark 或 light 类会固定配色，优先级高于系统偏好。',
          '没有类时，配色跟随 prefers-color-scheme 媒体查询。',
          '模板把访客选择写入 theme cookie，并用 head 中的内联脚本在首次绘制前应用类名。',
          '颜色用 light-dark() 定义一次，再由 color-scheme 固定明暗。',
        ],
      },
      {
        type: 'code',
        lang: 'html',
        title: 'src/layouts/Base.astro',
        code: `<script is:inline>
  (function () {
    var c = document.cookie;
    var i = c.indexOf("theme=");
    var theme = i >= 0 ? c.slice(i + 6).split(";")[0] : null;
    if (theme === "dark" || theme === "light") {
      document.documentElement.classList.add(theme);
    }
  })();
</script>`,
      },
      { type: 'h2', text: '图片的深色版本' },
      {
        type: 'ul',
        items: [
          '在管理后台打开 Content Types，编辑图片字段并启用 Dark mode variant；也可在 seed 中设置 darkVariant: true。',
          '编辑条目时点击 Add dark mode variant，从媒体库选择深色对应图。',
          '变体保存在字段值的 darkVariant 中；移除主图会一并移除变体，替换主图则保留变体。',
          'Image 组件会自动输出两张 img，分别带 emdash-image--light 与 emdash-image--dark 类，并按访客配色显示，alt 与尺寸沿用主图。',
          '重复器的 `image` 子字段也可以设置 `darkVariant`（直接放在子字段上，而不是 `options` 中），每行图片同样用 `<Image image={row.logo} />` 渲染。',
          '`portableText` 字段可设置 `options.darkVariant: true`；编辑者在图片设置中点击 Add dark mode variant 选择变体，变体保存在图片节点的 `darkVariant` 中（自带 `asset` 与尺寸），与主图共享 alt、标题、链接、对齐和显示尺寸。`PortableText` 组件会自动处理两张图。',
          '区块类型中的 `image`、`portableText` 字段以及重复器图片子字段也接受同样的设置。启用插槽属于兼容变更；关闭属于破坏性变更，需要新的区块类型版本。',
          '插件 Portable Text 区块的 `media_picker` 可设置 `darkActionId`（原始元素为 `dark_action_id`）保存变体 URL，渲染时传 `<Image image={node.logo} darkVariant={node.logo_dark} />`。',
          '之后关闭该选项只会在编辑器中隐藏插槽，已存储的变体仍会渲染；重新开启后可替换或移除变体。',
        ],
      },
      {
        type: 'code',
        lang: 'json',
        title: '.emdash/seed.json',
        code: `{
  "slug": "featured_image",
  "label": "Featured Image",
  "type": "image",
  "options": { "darkVariant": true }
}`,
      },
      {
        type: 'note',
        tone: 'info',
        title: '加载行为',
        text: '两张图默认都是懒加载。被 display: none 隐藏的图片不会被浏览器下载，因此访客只会获取当前配色对应的版本，切换配色时才加载另一张。加 priority 后两张都会设置 loading="eager" 与高抓取优先级；服务端无法判断访客配色，所以只对首屏主图使用 priority。若站点用 data-theme 等自定义约定，需要在同一代码路径同时设置 dark 和 light 类，或覆盖内置选择器。',
      },
    ],
  },
  {
    slug: 'taxonomies',
    title: '分类法',
    description: '用分类法组织内容，查询支持语言的术语，并构建分类归档页面。',
    blocks: [
      {
        type: 'p',
        text: '分类法是应用到集合的命名分类。EmDash 默认提供层级 category 与扁平 tag，站点也可以定义 genre、topic、difficulty 等自定义分类法。术语属于某个分类法，层级分类法可以有父子关系，扁平分类法只有一层。',
      },
      { type: 'h2', text: '管理术语' },
      {
        type: 'ul',
        items: [
          '在 Taxonomies 中点击 Add Category、Add Tag 或对应的添加操作，填写 label 与 slug。',
          '层级分类法可以为术语选择父级；用术语的更多菜单调整同级顺序。',
          '删除术语会移除内容上的分配，但不会删除内容条目。',
          '在集合列表中多选文章后可批量添加术语，也可粘贴最多 50 个公开文章 URL。',
          '批量结果会列出已更新、已跳过和无法更新的文章，写入失败时可重试。',
        ],
      },
      { type: 'h2', text: '自定义分类法查询' },
      {
        type: 'code',
        lang: 'typescript',
        title: '读取术语并按分类过滤',
        code: `import { getEmDashCollection, getTaxonomyTerms } from "emdash";

const genres = await getTaxonomyTerms("genre", { includeCounts: false });
const { entries: scienceFictionBooks } = await getEmDashCollection("books", {
  where: { genre: "science-fiction" },
});`,
      },
      { type: 'h2', text: '构建归档页面' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/category/[slug].astro',
        code: `---
import { decodeSlug, getEmDashCollection, getTerm } from "emdash";

const slug = decodeSlug(Astro.params.slug);
const category = slug
  ? await getTerm("category", slug, { locale: Astro.currentLocale, includeCounts: false })
  : null;

if (!category) return Astro.rewrite("/404");

const { entries: posts } = await getEmDashCollection("posts", {
  locale: Astro.currentLocale,
  where: { category: category.slug },
  orderBy: { published_at: "desc" },
});
---

<h1>{category.label}</h1>
<ul>
  {posts.map((post) => (
    <li><a href={"/posts/" + post.id}>{post.data.title}</a></li>
  ))}
</ul>`,
      },
      {
        type: 'note',
        tone: 'info',
        title: '展示与性能',
        text: 'where 的键是分类法名称，值是术语 slug。getEmDashEntry() 与 getEmDashCollection() 已把已分配术语填充到 entry.data.terms，列表页无需逐条查询；只在未填充时使用 getEntryTerms() 或 getTermsForEntries()。术语计数默认开启，不需要显示数量时传 includeCounts: false 跳过聚合。删除分类法不可撤销，相关查询会返回空结果，需要同步更新归档页面。',
      },
    ],
  },
  {
    slug: 'relations',
    title: '关联关系',
    description: '通过关联与 reference 字段连接不同集合的条目，并在模板中读取链接。',
    blocks: [
      {
        type: 'p',
        text: '关联连接两个集合并拥有条目之间的链接，例如文章的作者、课程的章节、商品的相关推荐。reference 字段从其中一端展示该关联，并为编辑者提供选择器。链接按条目的翻译组存储，因此同一条目的所有译文共享同一选择。',
      },
      { type: 'h2', text: '创建关联与字段' },
      {
        type: 'ul',
        items: [
          '两个内容类型必须已存在。打开 Content Types 下的 Relations，选择 New Relation。',
          'Links from 是选择的一端，Links to 是被选择的一端；为两端填写复数与单数名称，并确认 slug。',
          'How many 可为每一端设置 One、Any number 或 At most，并填写 Maximum。',
          '关联的每一端各可添加一个 reference 字段；同一端重复添加会被拒绝。',
          'reference 字段不存储自己的列，因此不能标记为 searchable 或 indexed，也不参与列表筛选与站内搜索。',
        ],
      },
      { type: 'h2', text: '在模板中读取链接' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/posts/[slug].astro',
        code: `---
import { decodeSlug, getEmDashEntry } from "emdash";

const slug = decodeSlug(Astro.params.slug);
if (!slug) return Astro.rewrite("/404");

const { entry: post, error } = await getEmDashEntry("posts", slug, {
  references: { author: true, related_posts: { limit: 6 } },
});
if (error) throw error;
if (!post) return Astro.rewrite("/404");

const author = post.references?.author.entries[0];
---

<h1>{post.data.title}</h1>
{author && <p>作者：{author.data.name}</p>}`,
      },
      {
        type: 'ul',
        items: [
          'reference 字段的值不在 data 中，必须在 references 选项里按字段 slug 声明后才会读取。',
          'true 表示按默认上限 50 条取第一页；需要更多时用 { limit, cursor }，每页最多 100 条。',
          'getEmDashReferences() 可用上一页返回的 cursor 获取单个字段的下一页。',
          '未声明 references 不会产生额外查询；声明后每个字段增加一次链接查询。',
          '被引用条目的 bylines 与 terms 不会被填充，需要从条目本身读取。',
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: '不可随意变更',
        text: '关联创建后，两个内容类型与 slug 不可更改；需要连接其他类型时应新建关联。降低数量上限不会删除已有链接，但超出新上限的选择在保存条目时会被拒绝。删除关联会同时删除链接和绑定到它的字段；从种子文件声明关联时，可用 emdash export-seed --with-content 一并导出条目的链接。',
      },
    ],
  },
  {
    slug: 'menus',
    title: '导航菜单',
    description: '在后台创建导航菜单，并在 Astro 布局中渲染支持语言的导航链接。',
    blocks: [
      {
        type: 'p',
        text: '菜单让编辑者维护有序链接而无需修改模板。菜单有一个稳定 name，例如 primary 或 footer，每个语言版本拥有独立的条目、标签与 slug；多语言站点应使用同一个 name，并在 Translations 面板维护其他语言版本。',
      },
      { type: 'h2', text: '创建菜单' },
      {
        type: 'ul',
        items: [
          '在 Menus 中点击 Create Menu，填写 name 与 label；模板查询 name，label 用于后台识别。',
          '点击 Add items 并选择来源：集合、分类法、列表页（如 All Posts）、自定义链接或标题（Heading）。可勾选多个条目、术语或列表页，自定义链接接受外部 URL 或站内根路径，标题没有 URL，用于分组其下的嵌套条目。',
          '在 Link 中输入会搜索站点的条目、术语和列表页；点击 Add another link（或 Add another heading）可一次添加多个；切换来源时已勾选的项会保留，已在菜单中的条目标记为 In menu。',
          '拖动行首手柄调整顺序和层级：向右拖动嵌套到上一行之下，向左拖动移出；每行的 ⋯ 菜单提供 Move up、Move down、Indent 和 Outdent，最多嵌套三层。',
          '点击行进行编辑。Link 显示当前链接，点击 Change 可重新选择或输入 URL；如果输入的 URL 已指向某个条目、术语或列表页（包括通过重定向），Use the page 会改为关联该页面，避免页面 slug 或 URL 模式变化后链接失效。',
          '条目可设置 CSS classes，由模板决定这些类名的效果。',
          '多语言站点在菜单的 Translations 面板创建其他语言版本，每个版本可以有不同 label。',
        ],
      },
      { type: 'h2', text: '渲染菜单' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/layouts/Base.astro',
        code: `---
import { getMenu } from "emdash";
import { getRelativeLocaleUrl } from "astro:i18n";

const locale = Astro.currentLocale;
const menu = await getMenu("primary", { locale });

function menuHref(url: string) {
  return locale && url.startsWith("/") ? getRelativeLocaleUrl(locale, url) : url;
}
---

{menu && (
  <nav aria-label="Primary navigation">
    <ul>
      {menu.items.map((item) => {
        const href = menuHref(item.url);
        return (
          <li class:list={item.cssClasses}>
            <a href={href} aria-current={Astro.url.pathname === href ? "page" : undefined}>
              {item.label}
            </a>
            {item.children.length > 0 && (
              <ul>
                {item.children.map((child) => (
                  <li><a href={menuHref(child.url)}>{child.label}</a></li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  </nav>
)}`,
      },
      {
        type: 'table',
        headers: ['条目类型', '返回的 URL'],
        rows: [
          ['内容条目', '集合的 urlPattern，没有 pattern 时为 /{collection}/{slug}'],
          ['分类术语', '/{taxonomy}/{slug}，使用解析后的术语译文'],
          ['集合归档', '/{collection}/'],
          ['自定义链接', '编辑者输入的外部 URL 或站内根路径'],
          ['标题（Heading）', '#'],
        ],
      },
      {
        type: 'note',
        tone: 'info',
        title: '解析规则',
        text: 'getMenu() 在名称不存在时返回 null，并会省略没有任何已发布译文的条目，其子项也一并省略。菜单返回的 URL 不含 Astro 的语言前缀，需要用 getRelativeLocaleUrl() 为站内路径补上。当前页链接建议设置 aria-current="page"。需要菜单定义列表时使用 getMenus()。多语言页面的布局预取会为菜单预取 `Astro.currentLocale` 的数据，传 `{ locale: Astro.currentLocale }` 可复用；分类法术语仍按需加载。',
      },
    ],
  },
  {
    slug: 'widgets',
    title: '小组件区域',
    description: '在模板中放置由编辑者管理的内容、菜单和内置组件小组件区域。',
    blocks: [
      {
        type: 'p',
        text: '小组件区域是站点模板中的命名位置：编辑者决定放什么，模板决定区域的位置与输出样式。需要在多处保持同步的内容适合用小组件区域，例如侧栏、页脚栏或促销信息；需要在条目内插入并独立修改的副本应使用 Section。',
      },
      { type: 'h2', text: '创建小组件区域' },
      {
        type: 'ul',
        items: [
          '在 Widgets 中点击 Add Widget Area，填写模板将查询的 name、后台 label 与可选描述。',
          '从 Available Widgets 拖入 Content、Menu 或 Component 类型的小组件。',
          '配置小组件后，在区域内拖动以调整顺序。',
          'Component 类型提供 recent posts、categories、tags、search 与 archives，可在后台设置条目数量、日期、计数与搜索占位文本。',
        ],
      },
      {
        type: 'table',
        headers: ['内置组件', '渲染内容'],
        rows: [
          ['core:recent-posts', '最近文章，可选日期、缩略图与链接模板'],
          ['core:categories', '分类链接，可选条目计数'],
          ['core:tags', '限定数量的标签链接，可选计数'],
          ['core:search', '提交到 /search 的搜索表单'],
          ['core:archives', '按月或按年的文章归档链接'],
        ],
      },
      { type: 'h2', text: '在布局中放置区域' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/layouts/BlogPost.astro',
        code: `---
import { WidgetArea } from "emdash/ui";
---

<aside aria-label="侧栏">
  <WidgetArea name="sidebar" class="sidebar-widgets" />
</aside>`,
      },
      {
        type: 'note',
        tone: 'info',
        title: '样式与作用域',
        text: 'WidgetArea 从 emdash/ui 导入，会按配置顺序获取区域，区域不存在或为空时不输出。包装器带 widget-area 与传入的 class，每个条目使用 widget、widget__title、widget__content 类。可传入 `components` 自定义内容小组件中的 Portable Text 渲染（与 `<PortableText components={...}>` 相同，包括嵌套表格、Columns 和 Cover）；多段落引用块保留 EmDash 的段落渲染器，可用 `type.blockquoteGroup` 替换。菜单和组件小组件不受影响。Astro 组件样式默认作用域化，要作用于区域内部标记时需使用 is:global 样式块。需要完全自定义标记时改用 getWidgetArea() 自行渲染。',
      },
    ],
  },
  {
    slug: 'page-layouts',
    title: '页面布局',
    description: '使用 select 字段让编辑者为单个页面选择不同布局，并由路由映射到 Astro 组件。',
    blocks: [
      {
        type: 'p',
        text: '页面布局让编辑者在 Default、Full Width、Landing Page 等页面模板之间选择。一个 select 字段保存选择，页面路由把字段值映射到对应的 Astro 布局组件。如果编辑者需要在同一页面内组合并排序多个区块，应改用 blocks 字段。',
      },
      { type: 'h2', text: '添加 template 字段' },
      {
        type: 'code',
        lang: 'json',
        title: '.emdash/seed.json',
        code: `{
  "slug": "template",
  "label": "Template",
  "type": "select",
  "validation": {
    "options": ["Default", "Full Width"]
  },
  "defaultValue": "Default"
}`,
      },
      { type: 'h2', text: '在路由中映射布局' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/pages/[slug].astro',
        code: `---
import { decodeSlug, getEmDashEntry } from "emdash";
import PageDefault from "../../layouts/PageDefault.astro";
import PageFullWidth from "../../layouts/PageFullWidth.astro";

const slug = decodeSlug(Astro.params.slug);
if (!slug) return Astro.rewrite("/404");

const { entry: page, error } = await getEmDashEntry("pages", slug);
if (error) throw error;
if (!page) return Astro.rewrite("/404");

const layouts = new Map([
  ["Default", PageDefault],
  ["Full Width", PageFullWidth],
]);

const Layout = layouts.get(page.data.template ?? "") ?? PageDefault;
---

<Layout page={page} />`,
      },
      {
        type: 'ul',
        items: [
          '每个布局组件接收 page 属性，并在自己的标记中包裹 Base 布局。',
          '选项值同时是存储值和后台下拉标签，建议使用 Full Width 这类可读名称，而不是 full-width。',
          '新增布局只需创建组件、把选项加入 select 字段，并在路由的 Map 中增加一行。',
          '常见布局包括 Default、Full Width、Landing Page，以及带 WidgetArea 侧栏的 Sidebar。',
        ],
      },
      {
        type: 'note',
        tone: 'info',
        title: '职责划分',
        text: '路由只负责读取条目与选择布局，标记和样式由各布局组件负责，因此新增布局不会让路由变复杂。布局组件可以复用 Base，也可以在其中放置 WidgetArea 或调用 getMenu()。',
      },
    ],
  },
  {
    slug: 'blocks',
    title: '区块',
    description: '定义带版本的区块类型，添加 blocks 字段，并用 Astro 组件渲染存储的页面组合。',
    blocks: [
      {
        type: 'p',
        text: 'blocks 字段保存有序的页面组合。每个条目记录区块类型、保留的 schema 版本、稳定 key 与该版本声明的字段；编辑者在内容编辑器中添加和排序区块，Astro 路由把每个类型映射到组件。',
      },
      { type: 'h2', text: '定义区块类型' },
      {
        type: 'code',
        lang: 'json',
        title: 'seed/seed.json',
        code: `{
  "blockTypes": [
    {
      "slug": "hero",
      "label": "Hero",
      "icon": "sparkle",
      "category": "Layout",
      "currentVersion": 1,
      "versions": [
        {
          "version": 1,
          "fields": [
            { "slug": "heading", "label": "Heading", "type": "string", "required": true },
            { "slug": "body", "label": "Body", "type": "portableText" },
            { "slug": "image", "label": "Image", "type": "image" },
            { "slug": "link_label", "label": "Link label", "type": "string" },
            { "slug": "link_url", "label": "Link URL", "type": "url" }
          ]
        }
      ]
    }
  ],
  "collections": [
    {
      "slug": "pages",
      "label": "Pages",
      "fields": [
        {
          "slug": "layout",
          "label": "Layout",
          "type": "blocks",
          "validation": {
            "allowedTypes": ["hero"],
            "maxItems": 20
          }
        }
      ]
    }
  ]
}`,
      },
      { type: 'h2', text: '创建组件并渲染' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/components/blocks/Hero.astro',
        code: `---
import { sanitizeHref } from "emdash";
import { Image, PortableText, type BlockComponentProps } from "emdash/ui";
import type { PageLayoutBlock } from "../../../emdash-env";

type HeroBlock = Extract<PageLayoutBlock, { _type: "hero" }>;
type Props = BlockComponentProps<HeroBlock>;

const { value } = Astro.props;
---

<section class="hero">
  <h1>{value.heading}</h1>
  {value.body && <PortableText value={value.body} />}
  {value.image && <Image image={value.image} />}
  {value.link_url && <a href={sanitizeHref(value.link_url)}>{value.link_label}</a>}
</section>`,
      },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/pages/pages/[slug].astro',
        code: `---
import { decodeSlug, getEmDashEntry } from "emdash";
import { Blocks, defineBlockComponents } from "emdash/ui";
import type { PageLayoutBlock } from "../../../emdash-env";
import Hero from "../../components/blocks/Hero.astro";

const slug = decodeSlug(Astro.params.slug);
if (!slug) return Astro.rewrite("/404");

const { entry: page, error } = await getEmDashEntry("pages", slug);
if (error) throw error;
if (!page) return Astro.rewrite("/404");

const components = defineBlockComponents<PageLayoutBlock>({
  hero: Hero,
});
---

<Blocks value={page.data.layout} components={components} />`,
      },
      {
        type: 'ul',
        items: [
          '每个组件接收 value、index 与 blockKey，value 含 _type、_version、_key，便于按保留版本做条件渲染。',
          'defineBlockComponents 要求为生成的字段联合类型中的每个 _type 提供组件，缺少映射会在类型层面暴露。',
          'Blocks 不执行内容、schema、媒体或网络查询，只按存储顺序渲染数组；组件需要额外数据时应自行查询。',
          '开发环境中未映射类型会显示占位并输出控制台警告；生产环境可传 fallback 组件。',
          'allowedTypes 的顺序决定区块选择器顺序，并按 category 分组。',
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: '版本变更',
        text: '新增可选字段、增加默认值或放宽校验属于兼容改动，可沿用当前版本号，存储区块在下次写入时获得默认值。删除字段、改变类型、新增必填字段或收紧校验属于破坏性改动，需要创建非活动版本：先部署能同时处理旧版与新版的渲染器，再激活新版本，最后用 migrateBlocks: true 显式迁移并保留每个区块的 _key。区块定义不支持 reference、JSON、slug、嵌套 blocks、唯一性与自定义小组件。区块内重复器的展示规则：子字段不超过三个且类型为 string、url、number、integer、select 或 image（最多一个图片，且该图片未设置 darkVariant）时显示为表格；设置了 darkVariant 的图片子字段会占满整行并在下方显示深色变体插槽。',
      },
    ],
  },
  {
    slug: 'sections',
    title: '区块组合',
    description: '创建可复用的 Portable Text 区块组，并向内容中插入独立副本。',
    blocks: [
      {
        type: 'p',
        text: 'Section 是可复用的 Portable Text 区块组。编辑者可以把 Section 插入任意 Portable Text 字段，插入后会复制内容，之后修改副本不会影响库中的源 Section。它适合 CTA、作者简介、标准提示等可重复的起点；如果希望一处修改同时更新所有位置，应使用小组件区域。',
      },
      { type: 'h2', text: '创建与插入' },
      {
        type: 'ul',
        items: [
          '在 Sections 中点击 New section，填写 title、slug 与可选 description。',
          '添加希望编辑者插入时获得的内容，并补充搜索关键词，便于在编辑器中找到。',
          'slug 只能包含小写字母、数字和连字符，用于模板与 API，不是公开页面 URL。',
          '在 Portable Text 中输入 /section，按标题、描述或关键词搜索并插入。',
          '插入时编辑器复制区块，之后对 Section 库的修改不会同步到已经插入的副本。',
        ],
      },
      { type: 'h2', text: '在种子文件中提供' },
      {
        type: 'code',
        lang: 'json',
        title: '.emdash/seed.json',
        code: `{
  "version": "1",
  "sections": [
    {
      "slug": "newsletter-signup",
      "title": "Newsletter signup",
      "description": "A short newsletter call to action",
      "keywords": ["newsletter", "subscribe", "email"],
      "source": "theme",
      "content": [
        {
          "_type": "block",
          "_key": "newsletter-heading",
          "style": "h3",
          "children": [
            {
              "_type": "span",
              "_key": "newsletter-heading-text",
              "text": "Receive new articles by email"
            }
          ]
        }
      ]
    }
  ]
}`,
      },
      { type: 'h2', text: '直接渲染 Section' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/components/NewsletterSection.astro',
        code: `---
import { getSection } from "emdash";
import { PortableText } from "emdash/ui";

const section = await getSection("newsletter-signup");
---

{section && (
  <aside aria-label={section.title}>
    <PortableText value={section.content} />
  </aside>
)}`,
      },
      {
        type: 'note',
        tone: 'info',
        title: '来源与同步',
        text: '种子文件提供的 Section 使用 source: "theme"，后台创建的为 "user"，从 WordPress 可复用区块导入的为 "import"。直接渲染路径每次都会读取库中的当前值，只有确实需要同步输出时才使用；否则在编辑器中插入独立副本更合适。手写种子文件后先运行 emdash seed --validate 校验。',
      },
    ],
  },
  {
    slug: 'site-settings',
    title: '站点设置',
    description: '在 Astro 模板中读取站点身份、展示、社交与 SEO 设置。',
    blocks: [
      {
        type: 'p',
        text: '站点设置保存全站通用的值，模板可以用它渲染站点标识、分页、日期处理、社交资料与搜索元数据。设置在配置前都是可选的，模板应为需要的值提供合适的回退。',
      },
      { type: 'h2', text: '配置分组' },
      {
        type: 'table',
        headers: ['分组', '包含的设置'],
        rows: [
          ['General', '站点状态、标题、标语、logo、favicon、公开 URL、每页文章数、日期格式与时区'],
          ['Social', '受支持社交服务的账号或 handle'],
          ['SEO', '标题分隔符、默认社交图、验证值、robots.txt 内容与 AI 训练退出选项'],
        ],
      },
      { type: 'h2', text: '在布局中读取设置' },
      {
        type: 'code',
        lang: 'astro',
        title: 'src/layouts/Base.astro（节选）',
        code: `---
import { getSiteSettings } from "emdash";
import { createPublicPageContext } from "emdash/page";
import { EmDashHead } from "emdash/ui/hooks";

const settings = await getSiteSettings();
const siteTitle = settings.title ?? "My site";
const page = createPublicPageContext({
  Astro,
  kind: "custom",
  pageType: "website",
  title: siteTitle,
  description: settings.tagline,
  siteName: siteTitle,
});
---

<!doctype html>
<html lang={Astro.currentLocale ?? "en"}>
  <head>
    <meta charset="UTF-8" />
    <title>{siteTitle}</title>
    <EmDashHead page={page} />
  </head>
  <body>
    <header>
      {settings.logo?.url ? (
        <img src={settings.logo.url} alt={settings.logo.alt ?? siteTitle} />
      ) : (
        siteTitle
      )}
    </header>
    <main><slot /></main>
  </body>
</html>`,
      },
      {
        type: 'ul',
        items: [
          'getSiteSettings() 返回已配置键的部分对象，并在返回前解析媒体引用。',
          '组件只需要一个值时使用 getSiteSetting()，例如 getSiteSetting("timezone")。',
          'logo、favicon 与默认社交图是媒体引用，渲染前检查 url，媒体被删除时解析值可能缺失。',
          'social 保存的是 handle 而不是完整链接，模板负责拼接服务地址。',
          '同一请求内后续的 getSiteSettings() 或 EmDashHead 调用会复用缓存结果。',
        ],
      },
      {
        type: 'note',
        tone: 'info',
        title: '格式与清空',
        text: 'dateFormat 是 "MMMM d, yyyy" 这类模式串，Intl.DateTimeFormat 不消费该语法；需要精确应用时应使用支持模式串的格式化库。通过 API 或 MCP 清空图片可把 logo、favicon 或 seo.defaultOgImage 设为 null，清空文本字段则发送空字符串；省略字段会保留原值。',
      },
    ],
  },
]
