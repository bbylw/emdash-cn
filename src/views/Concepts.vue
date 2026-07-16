<template>
  <div class="pt-14">
    <section class="px-4 sm:px-6 lg:px-8 pt-10 pb-12 max-w-[1400px] mx-auto">
      <div class="flex items-center gap-2 mb-4" v-reveal="0">
        <span class="font-display font-bold text-lg text-[var(--color-accent)] leading-none">—</span>
        <span class="eyebrow">核心概念</span>
      </div>
      <h1 class="font-display font-bold text-[2.25rem] sm:text-4xl tracking-tight leading-[1.05] mb-5" v-reveal="1">
        理解 EmDash 的<br />
        <span class="text-[var(--color-accent)]">架构与内容模型</span>
      </h1>
      <p class="text-base text-[var(--color-text-secondary)] leading-relaxed max-w-xl" v-reveal="2">
        EmDash 是一个 Astro 集成。将它加入配置，你就能得到一个完整的 CMS：后台管理面板、REST API、身份认证、媒体库以及插件系统。
      </p>
    </section>

    <EmDashDivider />

    <!-- Architecture -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="架构" title="工作原理" v-reveal="0" />
      <div class="surface p-5 mb-6" v-reveal="1">
        <pre class="font-mono text-[11px] sm:text-[13px] text-[var(--color-text-secondary)] overflow-x-auto leading-relaxed" v-pre>┌──────────────────────────────────────────────┐
│              Your Astro site                  │
│                                               │
│   Pages and components you write              │
│            │                                   │
│            │ getEmDashCollection() / getEmDashEntry()
│            ▼                                   │
│   ┌───────────────┐    ┌────────────────┐     │
│   │    Content     │    │  Admin panel   │     │
│   │   (your data)  │◄──►│ /_emdash/admin │     │
│   └───────────────┘    └────────────────┘     │
│            │                                   │
│   Database (SQLite / libSQL / D1 / Postgres)  │
│   Media storage (local / R2 / S3)              │
└──────────────────────────────────────────────┘</pre>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <SpotlightCard v-for="(item, i) in archItems" :key="item.title" v-reveal="i">
          <h3 class="font-display font-semibold text-sm mb-1.5">{{ item.title }}</h3>
          <p class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed">{{ item.desc }}</p>
        </SpotlightCard>
      </div>
    </section>

    <EmDashDivider />

    <!-- Collections & Fields -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="集合与字段" title="定义内容结构" description="集合是内容类型（文章、页面、产品）。字段定义决定每条条目数据的结构。" v-reveal="0" />

      <div v-reveal="1" class="mb-6">
        <h3 class="font-display font-bold text-base mb-3">集合属性</h3>
        <div class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)]">
          <table class="w-full text-[13px]">
            <thead>
              <tr class="border-b border-[var(--color-border)]">
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">属性</th>
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">描述</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--color-border-soft)]">
              <tr v-for="p in collectionProps" :key="p.prop" class="hover:bg-[var(--color-panel)]">
                <td class="py-2 px-4 font-mono text-[var(--color-accent)]">{{ p.prop }}</td>
                <td class="py-2 px-4 text-[var(--color-text-secondary)]">{{ p.desc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-reveal="2" class="mb-6">
        <h3 class="font-display font-bold text-base mb-3">集合功能</h3>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-2">
          <SpotlightCard v-for="f in collectionFeatures" :key="f.name">
            <div class="font-mono text-xs text-[var(--color-accent)] mb-1">{{ f.name }}</div>
            <div class="text-[13px] text-[var(--color-text-secondary)]">{{ f.desc }}</div>
          </SpotlightCard>
        </div>
      </div>

      <div v-reveal="3">
        <h3 class="font-display font-bold text-base mb-3">字段类型（16 种）</h3>
        <div class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)]">
          <table class="w-full text-[13px]">
            <thead>
              <tr class="border-b border-[var(--color-border)]">
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">类型</th>
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">SQLite</th>
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">描述</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--color-border-soft)]">
              <tr v-for="ft in fieldTypes" :key="ft.type" class="hover:bg-[var(--color-panel)]">
                <td class="py-2 px-4 font-mono text-[var(--color-accent)]">{{ ft.type }}</td>
                <td class="py-2 px-4 font-mono text-[11px] text-[var(--color-text-muted)]">{{ ft.col }}</td>
                <td class="py-2 px-4 text-[var(--color-text-secondary)]">{{ ft.desc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- Content Model -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="内容模型" title="系统字段与工作流" v-reveal="0" />
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-6">
        <SpotlightCard v-reveal="0">
          <h3 class="font-display font-bold text-sm mb-3 text-[var(--color-accent)]">系统字段</h3>
          <div class="space-y-1.5">
            <div v-for="sf in systemFields" :key="sf.field" class="flex items-start gap-2 text-[12px]">
              <span class="font-mono text-[var(--color-accent)] min-w-[120px]">{{ sf.field }}</span>
              <span class="text-[var(--color-text-secondary)]">{{ sf.purpose }}</span>
            </div>
          </div>
        </SpotlightCard>
        <SpotlightCard v-reveal="1">
          <h3 class="font-display font-bold text-sm mb-3 text-[var(--color-brand)]">工作流</h3>
          <div class="space-y-2.5">
            <div>
              <div class="text-[11px] font-mono text-[var(--color-text-muted)] mb-0.5">非开发者 → 后台面板</div>
              <div class="text-[13px] text-[var(--color-text-secondary)]">打开 Content Types → Add Collection → 可视化构建器定义字段 → 开始创建内容</div>
            </div>
            <div>
              <div class="text-[11px] font-mono text-[var(--color-text-muted)] mb-0.5">开发者 → CLI</div>
              <div class="text-[13px] text-[var(--color-text-secondary)]">生成类型、导出/导入 seed 文件，在环境间移动模型</div>
            </div>
          </div>
        </SpotlightCard>
      </div>
      <div v-reveal="2">
        <h3 class="font-display font-bold text-base mb-3">Seed 文件</h3>
        <TerminalWindow title=".emdash/seed.json" lang="json" :code="seedCode" />
      </div>
    </section>

    <EmDashDivider />

    <!-- Admin Panel -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="后台面板" title="管理界面" description="后台面板服务于 /_emdash/admin/ 路径，自动适配你的集合、插件和登录用户角色。" v-reveal="0" />

      <div v-reveal="1" class="mb-6">
        <h3 class="font-display font-bold text-base mb-3">界面一览</h3>
        <div class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)]">
          <table class="w-full text-[13px]">
            <thead>
              <tr class="border-b border-[var(--color-border)]">
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">路径</th>
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">界面</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--color-border-soft)]">
              <tr v-for="s in adminScreens" :key="s.path" class="hover:bg-[var(--color-panel)]">
                <td class="py-2 px-4 font-mono text-[var(--color-accent)]">{{ s.path }}</td>
                <td class="py-2 px-4 text-[var(--color-text-secondary)]">{{ s.screen }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-reveal="2" class="mb-6">
        <h3 class="font-display font-bold text-base mb-3">用户角色</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          <SpotlightCard v-for="r in roles" :key="r.name">
            <div class="font-mono text-xs text-[var(--color-accent)] mb-1">{{ r.level }}</div>
            <h4 class="font-display font-semibold text-sm mb-1">{{ r.name }}</h4>
            <p class="text-[12px] text-[var(--color-text-secondary)] leading-relaxed">{{ r.desc }}</p>
          </SpotlightCard>
        </div>
      </div>

      <div v-reveal="3">
        <h3 class="font-display font-bold text-base mb-3">媒体库</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div v-for="f in mediaFeatures" :key="f" class="flex items-center gap-2 text-[13px] text-[var(--color-text-secondary)]">
            <span class="text-[var(--color-accent)]">—</span>
            {{ f }}
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <div class="surface p-8" v-reveal="0">
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div>
            <h2 class="font-display font-bold text-xl mb-1.5">深入了解插件系统</h2>
            <p class="text-[var(--color-text-secondary)] text-sm">了解沙箱化插件和原生插件的区别。</p>
          </div>
          <router-link to="/plugins" class="inline-flex items-center gap-2 px-4 py-2 rounded-md text-[13px] font-semibold" style="background: var(--color-accent); color: var(--color-base);">
            插件系统 →
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import TerminalWindow from '@/components/TerminalWindow.vue'
import SpotlightCard from '@/components/SpotlightCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import EmDashDivider from '@/components/EmDashDivider.vue'

const archItems = [
  { title: '你的内容模型', desc: '在后台面板或用 CLI 定义集合和字段，随时可变。可导出为 JSON seed 文件用于版本控制。' },
  { title: '内容是实时的', desc: '通过 Astro Live Collections 在运行时提供。编辑器保存后即时可见。' },
  { title: '用插件扩展', desc: '原生插件在主机环境中运行，沙箱化插件在隔离运行时中运行，具有基于能力的权限。' },
]

const collectionProps = [
  { prop: 'slug', desc: 'URL 安全标识符（如 posts, products）' },
  { prop: 'label', desc: '显示名称（如 "博客文章"）' },
  { prop: 'labelSingular', desc: '单数形式（如 "文章"）' },
  { prop: 'description', desc: '可选的编辑器描述' },
  { prop: 'icon', desc: '后台侧边栏的 Lucide 图标名称' },
  { prop: 'supports', desc: '功能：drafts, revisions, preview, scheduling, search, seo' },
]

const collectionFeatures = [
  { name: 'drafts', desc: '草稿/发布工作流' },
  { name: 'revisions', desc: '版本快照追踪' },
  { name: 'preview', desc: '草稿预览 URL' },
  { name: 'scheduling', desc: '定时发布' },
]

const fieldTypes = [
  { type: 'string', col: 'TEXT', desc: '短文本输入' },
  { type: 'text', col: 'TEXT', desc: '多行文本' },
  { type: 'slug', col: 'TEXT', desc: 'URL 安全标识符' },
  { type: 'number', col: 'REAL', desc: '十进制数字' },
  { type: 'integer', col: 'INTEGER', desc: '整数' },
  { type: 'boolean', col: 'INTEGER', desc: 'True/false 开关' },
  { type: 'datetime', col: 'TEXT', desc: '日期时间 (ISO 8601)' },
  { type: 'select', col: 'TEXT', desc: '单选下拉' },
  { type: 'multiSelect', col: 'JSON', desc: '多选' },
  { type: 'portableText', col: 'JSON', desc: '富文本 (TipTap)' },
  { type: 'image', col: 'TEXT', desc: '媒体库图片引用' },
  { type: 'file', col: 'TEXT', desc: '文件引用' },
  { type: 'reference', col: 'TEXT', desc: '另一集合的条目引用' },
  { type: 'json', col: 'JSON', desc: '任意 JSON 数据' },
  { type: 'url', col: 'TEXT', desc: 'URL 值' },
  { type: 'repeater', col: 'JSON', desc: '重复字段组' },
]

const systemFields = [
  { field: 'id', purpose: '稳定唯一标识符' },
  { field: 'slug', purpose: 'URL 安全标识符，每个 locale 唯一' },
  { field: 'status', purpose: 'draft, published, 或 scheduled' },
  { field: 'author_id', purpose: '创建条目的用户' },
  { field: 'created_at', purpose: '创建时间戳' },
  { field: 'updated_at', purpose: '更新时间戳' },
  { field: 'published_at', purpose: '发布时间戳' },
  { field: 'version', purpose: '每次保存递增' },
]

const seedCode = `{
  "version": "1",
  "collections": [
    {
      "slug": "posts",
      "label": "Blog Posts",
      "labelSingular": "Post",
      "supports": ["drafts", "revisions", "preview"],
      "fields": [
        { "slug": "title", "type": "string", "required": true },
        { "slug": "content", "type": "portableText" }
      ]
    }
  ],
  "taxonomies": [
    { "name": "category", "label": "Categories", "hierarchical": true }
  ],
  "menus": [
    { "name": "primary", "label": "Primary Navigation" }
  ]
}`

const adminScreens = [
  { path: '/', screen: '仪表盘' },
  { path: '/content/:collection', screen: '内容列表' },
  { path: '/content/:collection/:id', screen: '内容编辑器' },
  { path: '/content/:collection/new', screen: '新建条目' },
  { path: '/media', screen: '媒体库' },
  { path: '/content-types', screen: 'Schema 构建器' },
  { path: '/menus', screen: '导航菜单' },
  { path: '/widgets', screen: '小组件区域' },
  { path: '/taxonomies', screen: '分类和标签' },
  { path: '/settings', screen: '站点设置' },
  { path: '/plugins/:pluginId/*', screen: '插件页面' },
]

const roles = [
  { level: '10', name: '订阅者', desc: '只能读取已发布内容' },
  { level: '20', name: '贡献者', desc: '可以编写草稿，但不能发布' },
  { level: '30', name: '作者', desc: '可以编写和发布自己的内容' },
  { level: '40', name: '编辑', desc: '可以管理所有内容' },
  { level: '50', name: '管理员', desc: '完全访问权限，包括 Schema 和设置' },
]

const mediaFeatures = [
  '网格和列表视图',
  '按类型和日期搜索和筛选',
  '拖放上传',
  '带元数据的图片预览',
  '批量选择和删除',
  '上传直接从浏览器到存储后端',
  '大文件不受请求大小限制',
  '签名 URL 访问',
]
</script>
