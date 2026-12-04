<template>
  <div class="pt-14">
    <!-- ── Hero ── -->
    <section class="relative px-4 sm:px-6 lg:px-8 pt-12 pb-20 max-w-[1400px] mx-auto overflow-hidden">
      <!-- Em dash watermark -->
      <div class="dash-watermark" style="top: -20px; right: -40px; font-size: 18rem; opacity: 0.025;">—</div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Left: 7 cols -->
        <div class="lg:col-span-7 relative z-10">
          <div class="flex items-center gap-2 mb-5" v-reveal="0">
            <span class="w-1.5 h-1.5 rounded-full bg-[var(--color-brand)]" style="animation: pulse 2s ease-in-out infinite;"></span>
            <span class="eyebrow">稳定版 · 基于 Astro</span>
          </div>
          <h1 class="font-display font-bold text-[2.5rem] sm:text-5xl lg:text-[3.75rem] tracking-tight leading-[1.02] mb-5" v-reveal="1">
            WordPress 的理念，<br />
            <span class="text-[var(--color-accent)]">现代 TypeScript</span><br />
            的实现。
          </h1>
          <p class="text-base text-[var(--color-text-secondary)] leading-relaxed max-w-lg mb-7" v-reveal="2">
            EmDash 是一个 Astro 原生的内容管理系统。它汲取了 WordPress 可扩展性、后台管理体验、插件生态的核心理念，并在 serverless、类型安全的基础上重新构建。插件运行在沙箱化的隔离环境中，彻底解决了安全难题。
          </p>
          <div class="flex flex-wrap items-center gap-3 mb-8" v-reveal="3">
            <router-link to="/getting-started"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-md text-[13px] font-semibold transition-transform hover:scale-[1.02]"
              style="background: var(--color-accent); color: var(--color-base);">
              快速开始
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </router-link>
            <router-link to="/introduction"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-md text-[13px] font-semibold border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] transition-colors">
              了解更多
            </router-link>
          </div>
          <!-- Install command -->
          <div class="flex items-center gap-2 text-[11px] font-mono text-[var(--color-text-muted)]" v-reveal="4">
            <span class="text-[var(--color-border)]">$</span>
            <span>npm create emdash@latest</span>
          </div>
        </div>

        <!-- Right: 5 cols - Code window -->
        <div class="lg:col-span-5 space-y-3" v-reveal="3">
          <TerminalWindow
            title="astro.config.mjs"
            lang="typescript"
            :code="heroCode"
          />
          <div class="grid grid-cols-3 gap-2">
            <div class="surface p-3 text-center">
              <div class="font-mono font-bold text-xl text-[var(--color-brand)]">17</div>
              <div class="text-[10px] text-[var(--color-text-muted)] mt-0.5">字段类型</div>
            </div>
            <div class="surface p-3 text-center">
              <div class="font-mono font-bold text-xl text-[var(--color-accent)]">6</div>
              <div class="text-[10px] text-[var(--color-text-muted)] mt-0.5">数据库选项</div>
            </div>
            <div class="surface p-3 text-center">
              <div class="font-mono font-bold text-xl text-[var(--color-violet)]">30</div>
              <div class="text-[10px] text-[var(--color-text-muted)] mt-0.5">钩子事件</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- ── Features Bento ── -->
    <section class="px-4 sm:px-6 lg:px-8 py-16 max-w-[1400px] mx-auto">
      <SectionHeading
        eyebrow="核心特性"
        title="为什么选择 EmDash？"
        description="如果用今天的工具从零开始，WordPress 会长成什么样子 — 这就是 EmDash。"
        v-reveal="0"
      />

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        <!-- Large card: Sandboxed Plugins -->
        <SpotlightCard class="md:col-span-2 lg:col-span-2 lg:row-span-2" v-reveal="0">
          <div class="flex items-center gap-2.5 mb-3">
            <span class="font-display font-bold text-lg text-[var(--color-accent)]">—</span>
            <h3 class="font-display font-bold text-base">沙箱化插件</h3>
          </div>
          <p class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed mb-4">
            WordPress 插件对数据库、文件系统和用户数据拥有完全访问权限。一个存在漏洞的插件就可能让整个站点沦陷。EmDash 插件运行在隔离的沙箱中（Cloudflare 上为 Dynamic Worker，Node.js 上为 `workerd` 子进程），每个插件都带有声明式的能力清单 — 请求了 <code class="text-[var(--color-brand)] font-mono text-xs">content:read</code> 和 <code class="text-[var(--color-brand)] font-mono text-xs">email:send</code> 的插件，就只能做这两件事。
          </p>
          <TerminalWindow title="plugin.ts" lang="typescript" :code="pluginCode" />
        </SpotlightCard>

        <!-- Portable Text -->
        <SpotlightCard v-reveal="1">
          <div class="flex items-center gap-2 mb-3">
            <span class="text-[var(--color-brand)] font-mono text-xs">PT</span>
            <h3 class="font-display font-semibold text-sm">结构化内容</h3>
          </div>
          <p class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed">
            使用 Portable Text 替代序列化的 HTML。内容与 DOM 表现解耦，无需解析 HTML，即可渲染为网页、移动应用、邮件或 API 响应。
          </p>
        </SpotlightCard>

        <!-- Agent-native -->
        <SpotlightCard v-reveal="2">
          <div class="flex items-center gap-2 mb-3">
            <span class="text-[var(--color-violet)] font-mono text-xs">AI</span>
            <h3 class="font-display font-semibold text-sm">为 Agent 而生</h3>
          </div>
          <p class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed">
            发布 Agent 技能、CLI 工具和 MCP server，让 Claude、ChatGPT 等 AI 工具能直接与你的站点交互。
          </p>
        </SpotlightCard>

        <!-- Cloud-portable -->
        <SpotlightCard v-reveal="3">
          <div class="flex items-center gap-2 mb-3">
            <span class="text-[var(--color-sky)] font-mono text-xs">☁</span>
            <h3 class="font-display font-semibold text-sm">随处可运行</h3>
          </div>
          <p class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed">
            每一层都使用可移植的抽象：SQL 用 Kysely，存储用 S3 API。支持 SQLite、D1、Turso、PostgreSQL、R2、AWS S3 或本地文件系统。
          </p>
        </SpotlightCard>

        <!-- Type safety -->
        <SpotlightCard v-reveal="4">
          <div class="flex items-center gap-2 mb-3">
            <span class="text-[var(--color-brand)] font-mono text-xs">TS</span>
            <h3 class="font-display font-semibold text-sm">全栈类型安全</h3>
          </div>
          <p class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed">
            从数据库 Schema 生成 TypeScript 类型。查询到模板，全链路自动补全、类型检查，编辑器即帮手。
          </p>
        </SpotlightCard>
      </div>
    </section>

    <EmDashDivider />

    <!-- ── Templates ── -->
    <section class="px-4 sm:px-6 lg:px-8 py-16 max-w-[1400px] mx-auto">
      <SectionHeading
        eyebrow="模板"
        title="四款入门模板"
        description="选择最适合你场景的起点，一键创建项目。"
        v-reveal="0"
      />
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <SpotlightCard v-for="(tpl, i) in templates" :key="tpl.name" v-reveal="i">
          <div class="aspect-[5/3] rounded-md mb-3 flex items-center justify-center border border-[var(--color-border-soft)]" :style="{ background: tpl.bg }">
            <span class="font-display font-bold text-2xl" :style="{ color: tpl.fg }">{{ tpl.name }}</span>
          </div>
          <h3 class="font-display font-semibold text-sm mb-1.5">{{ tpl.title }}</h3>
          <p class="text-[13px] text-[var(--color-text-secondary)] mb-3">{{ tpl.desc }}</p>
          <ul class="space-y-1">
            <li v-for="f in tpl.features" :key="f" class="flex items-center gap-1.5 text-[11px] text-[var(--color-text-muted)]">
              <span class="text-[var(--color-accent)]">—</span>
              {{ f }}
            </li>
          </ul>
        </SpotlightCard>
      </div>
    </section>

    <EmDashDivider />

    <!-- ── Comparison ── -->
    <section class="px-4 sm:px-6 lg:px-8 py-16 max-w-[1400px] mx-auto">
      <SectionHeading
        eyebrow="对比"
        title="EmDash vs 传统 CMS"
        description="不同 CMS 架构适合不同需求。EmDash 将内容管理与前端部署整合为单一项目。"
        v-reveal="0"
      />
      <div class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)]" v-reveal="1">
        <table class="w-full text-[13px]">
          <thead>
            <tr class="border-b border-[var(--color-border)]">
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">维度</th>
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">传统 CMS</th>
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">Headless CMS</th>
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-accent)] uppercase tracking-wider">EmDash</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--color-border-soft)]">
            <tr v-for="row in comparison" :key="row.dim" class="hover:bg-[var(--color-panel)] transition-colors">
              <td class="py-2.5 px-4 font-medium text-[var(--color-text-primary)]">{{ row.dim }}</td>
              <td class="py-2.5 px-4 text-[var(--color-text-secondary)]">{{ row.trad }}</td>
              <td class="py-2.5 px-4 text-[var(--color-text-secondary)]">{{ row.headless }}</td>
              <td class="py-2.5 px-4 text-[var(--color-accent)]">{{ row.emdash }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <EmDashDivider />

    <!-- ── Portable platform ── -->
    <section class="px-4 sm:px-6 lg:px-8 py-16 max-w-[1400px] mx-auto">
      <SectionHeading
        eyebrow="可移植性"
        title="可移植的平台"
        description="EmDash 在每一层都使用可移植的抽象。在 Cloudflare 上表现最佳，但并不被其锁定。"
        v-reveal="0"
      />
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <SpotlightCard v-for="(layer, i) in layers" :key="layer.layer" v-reveal="i">          <div class="eyebrow mb-2">{{ layer.layer }}</div>
          <div class="flex items-center gap-2 mb-2">
            <div class="w-1.5 h-1.5 rounded-full" :style="{ background: layer.color }"></div>
            <span class="font-display font-semibold text-sm">{{ layer.cloudflare }}</span>
          </div>
          <div class="text-[11px] text-[var(--color-text-muted)] leading-relaxed">
            <span class="text-[var(--color-text-secondary)]">兼容：</span>{{ layer.compat }}
          </div>
        </SpotlightCard>
      </div>
    </section>

    <EmDashDivider />

    <!-- ── CTA ── -->
    <section class="px-4 sm:px-6 lg:px-8 py-16 max-w-[1400px] mx-auto">
      <div class="relative rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-panel)] p-10 sm:p-14" v-reveal="0">
        <div class="absolute inset-0 opacity-40" style="background-image: radial-gradient(circle at 20% 50%, rgba(212, 168, 67, 0.08), transparent 50%), radial-gradient(circle at 80% 50%, rgba(78, 204, 162, 0.05), transparent 50%);"></div>
        <div class="relative">
          <div class="flex items-center gap-2 mb-4">
            <span class="font-display font-bold text-xl text-[var(--color-accent)]">—</span>
            <span class="eyebrow">开始使用</span>
          </div>
          <h2 class="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-3 leading-tight">
            5 分钟创建你的<br />
            <span class="text-[var(--color-accent)]">第一个 EmDash 站点</span>
          </h2>
          <p class="text-[var(--color-text-secondary)] text-sm max-w-md mb-6">
            从安装到发布第一篇文章，完整的设置向导和类型安全，让非开发人员也能管理内容。
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <router-link to="/getting-started"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-[13px] font-semibold transition-transform hover:scale-[1.02]"
              style="background: var(--color-accent); color: var(--color-base);">
              快速开始
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </router-link>
            <a href="https://github.com/emdash-cms/emdash" target="_blank" rel="noopener"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-[13px] font-semibold border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors">
              查看源码
            </a>
          </div>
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

const heroCode = [
  'imp' + 'ort { defineConfig } from "astro/config";',
  'imp' + 'ort emdash, { local } from "emdash/astro";',
  'imp' + 'ort { sqlite } from "emdash/db";',
  '',
  'export default defineConfig({',
  '  integrations: [',
  '    emdash({',
  '      database: sqlite({ url: "file:./data.db" }),',
  '      storage: local({',
  '        directory: "./uploads",',
  '        baseUrl: "/_emdash/api/media/file",',
  '      }),',
  '    }),',
  '  ],',
  '});',
].join('\n')

const pluginCode = [
  'export default () =>',
  '  definePlugin({',
  '    id: "notify-on-publish",',
  '    capabilities: ["content:read", "email:send"],',
  '    hooks: {',
  '      "content:afterSave": async (event, ctx) => {',
  '        if (event.content.status !== "published") return;',
  '        await ctx.email.send({',
  '          to: "editors@example.com",',
  '          subject: `New post: ${event.content.title}`,',
  '        });',
  '      },',
  '    },',
  '  });',
].join('\n')

const templates = [
  {
    name: 'Starter',
    title: '入门',
    desc: '通用起点，内置文章与页面，适合大多数站点。',
    bg: 'linear-gradient(135deg, #161310 0%, #181c1a 100%)',
    fg: '#4ecca2',
    features: ['文章与页面', '示例内容', '类型安全查询', '响应式图片'],
  },
  {
    name: 'Blog',
    title: '博客',
    desc: '经典博客，带有侧边栏小组件、搜索和 RSS。',
    bg: 'linear-gradient(135deg, #161310 0%, #1d1915 100%)',
    fg: '#4ecca2',
    features: ['分类与标签', '全文搜索', '评论就绪', 'RSS 订阅'],
  },
  {
    name: 'Marketing',
    title: '营销',
    desc: '以照片为主、由模块化区块搭建的着陆页。',
    bg: 'linear-gradient(135deg, #161310 0%, #2a2014 100%)',
    fg: '#d4a843',
    features: ['照片主视觉与 CTA', 'Logo 墙与数据区块', '文本与照片区块', '定价与 FAQ'],
  },
  {
    name: 'Portfolio',
    title: '作品集',
    desc: '用于展示创意作品的视觉化作品集。',
    bg: 'linear-gradient(135deg, #161310 0%, #1a1424 100%)',
    fg: '#9d8bc4',
    features: ['项目网格', '标签筛选', '案例研究', 'RSS 订阅'],
  },
]

const comparison = [
  { dim: '架构', trad: '单体应用', headless: '解耦架构', emdash: '与 Astro 整合' },
  { dim: '前端', trad: '主题/模板', headless: '自带前端', emdash: 'Astro 组件' },
  { dim: '部署', trad: '单独服务器', headless: 'CMS + 前端', emdash: '单一部署' },
  { dim: '类型安全', trad: '运行时', headless: 'API 类型', emdash: '全栈 TypeScript' },
  { dim: '内容更新', trad: '即时', headless: 'Webhook/重建', emdash: '即时 (SSR)' },
  { dim: '插件模型', trad: '同进程', headless: 'API 扩展', emdash: '原生或沙箱化钩子' },
]

const layers = [
  { layer: '数据库', cloudflare: 'D1', compat: 'SQLite、Turso、PostgreSQL', color: '#4ecca2' },
  { layer: '存储', cloudflare: 'R2', compat: 'AWS S3、本地文件系统', color: '#d4a843' },
  { layer: '会话', cloudflare: 'KV', compat: 'Redis、基于文件', color: '#9d8bc4' },
  { layer: '插件', cloudflare: 'Worker 隔离环境', compat: '`workerd` 子进程（Node.js）', color: '#e8826b' },
]
</script>

<style scoped>
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
</style>
