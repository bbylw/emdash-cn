<template>
  <div class="pt-14">
    <!-- Hero -->
    <section class="px-4 sm:px-6 lg:px-8 pt-10 pb-12 max-w-[1400px] mx-auto relative overflow-hidden">
      <div class="dash-watermark" style="bottom: -60px; left: -30px; font-size: 14rem; opacity: 0.02;">—</div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-8 relative z-10">
          <div class="flex items-center gap-2 mb-4" v-reveal="0">
            <span class="font-display font-bold text-lg text-[var(--color-accent)] leading-none">—</span>
            <span class="eyebrow">介绍</span>
          </div>
          <h1 class="font-display font-bold text-[2.25rem] sm:text-4xl tracking-tight leading-[1.05] mb-5" v-reveal="1">
            EmDash 是一个<br />
            <span class="text-[var(--color-accent)]">Astro 原生</span>的内容管理系统
          </h1>
          <p class="text-base text-[var(--color-text-secondary)] leading-relaxed max-w-xl" v-reveal="2">
            它将熟悉的 CMS 模式 — 集合、分类法、菜单、小组件和精致的后台 UI — 直接带入你的 Astro 站点，同时提供完整的 TypeScript 支持和可移植部署。内容存储在 SQL 数据库中，媒体存储在 S3 兼容的存储中，编辑即所见。
          </p>
        </div>
        <div class="lg:col-span-4" v-reveal="3">
          <div class="surface p-5 space-y-2.5 text-[13px]">
            <div class="eyebrow mb-2">元数据</div>
            <div class="flex justify-between"><span class="text-[var(--color-text-muted)]">框架</span><span>Astro 7</span></div>
            <div class="flex justify-between"><span class="text-[var(--color-text-muted)]">语言</span><span>TypeScript</span></div>
            <div class="flex justify-between"><span class="text-[var(--color-text-muted)]">数据库</span><span>SQLite / D1 / PG</span></div>
            <div class="flex justify-between"><span class="text-[var(--color-text-muted)]">存储</span><span>R2 / S3 / 本地</span></div>
            <div class="flex justify-between"><span class="text-[var(--color-text-muted)]">状态</span><span class="text-[var(--color-accent)]">稳定</span></div>
            <div class="flex justify-between"><span class="text-[var(--color-text-muted)]">许可</span><span>MIT</span></div>
          </div>
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- What EmDash Is / Is Not -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="定位" title="EmDash 是什么" v-reveal="0" />
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <SpotlightCard v-reveal="0">
          <h3 class="font-display font-bold text-base mb-4 text-[var(--color-brand)]">关键特性</h3>
          <ul class="space-y-3">
            <li v-for="item in whatIs" :key="item.title">
              <div class="flex items-start gap-2.5">
                <span class="text-[var(--color-brand)] mt-0.5 flex-shrink-0">—</span>
                <div>
                  <div class="font-semibold text-[13px] text-[var(--color-text-primary)]">{{ item.title }}</div>
                  <div class="text-[13px] text-[var(--color-text-secondary)] mt-0.5 leading-relaxed">{{ item.desc }}</div>
                </div>
              </div>
            </li>
          </ul>
        </SpotlightCard>
        <SpotlightCard v-reveal="1">
          <h3 class="font-display font-bold text-base mb-4 text-[var(--color-coral)]">EmDash 不是什么</h3>
          <ul class="space-y-3">
            <li v-for="item in whatIsNot" :key="item.title">
              <div class="flex items-start gap-2.5">
                <span class="text-[var(--color-coral)] mt-0.5 flex-shrink-0">—</span>
                <div>
                  <div class="font-semibold text-[13px] text-[var(--color-text-primary)]">{{ item.title }}</div>
                  <div class="text-[13px] text-[var(--color-text-secondary)] mt-0.5 leading-relaxed">{{ item.desc }}</div>
                </div>
              </div>
            </li>
          </ul>
        </SpotlightCard>
      </div>
    </section>

    <EmDashDivider />

    <!-- Who is it for -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="面向人群" title="谁在使用 EmDash" v-reveal="0" />
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <SpotlightCard v-for="(p, i) in audience" :key="p.role" v-reveal="i">          <div class="flex items-center gap-2 mb-3">
            <span class="font-mono text-xs font-bold" :style="{ color: `rgb(${p.color})` }">{{ p.icon }}</span>
            <span class="text-[var(--color-border)]">—</span>
          </div>
          <h3 class="font-display font-semibold text-sm mb-2">{{ p.role }}</h3>
          <p class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed">{{ p.desc }}</p>
        </SpotlightCard>
      </div>
    </section>

    <EmDashDivider />

    <!-- Architecture -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="架构" title="工作原理" description="EmDash 在你的 Astro 站点内部运行，连接内容引擎、后台面板和插件到数据层。" v-reveal="0" />
      <div class="surface p-5 sm:p-7" v-reveal="1">
        <pre class="font-mono text-[11px] sm:text-[13px] text-[var(--color-text-secondary)] overflow-x-auto leading-relaxed" v-pre>┌──────────────────────────────────────────────────────────┐
│                     Your Astro Site                       │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │               EmDash Integration                   │   │
│  │                                                    │   │
│  │   ┌───────────┐  ┌───────────┐  ┌────────────┐   │   │
│  │   │  Content  │  │   Admin   │  │  Plugins   │   │   │
│  │   │  Engine   │  │  Panel    │  │            │   │   │
│  │   └───────────┘  └───────────┘  └────────────┘   │   │
│  │                        │                           │   │
│  │   ┌──────────────────────────────────────────┐    │   │
│  │   │            Data Layer                      │    │   │
│  │   │  DB (SQLite / libSQL / D1 / Postgres)     │    │   │
│  │   │  + media store                              │    │   │
│  │   └──────────────────────────────────────────┘    │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Astro Framework                       │   │
│  │   Live Collections · Sessions · Middleware         │   │
│  └──────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────┘</pre>
      </div>
    </section>

    <EmDashDivider />

    <!-- Core concepts -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="核心概念" title="贯穿文档的关键概念" v-reveal="0" />
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <SpotlightCard v-for="(c, i) in coreConcepts" :key="c.term" v-reveal="i">          <div class="font-mono text-xs text-[var(--color-accent)] mb-1.5">{{ c.term }}</div>
          <div class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed">{{ c.desc }}</div>
        </SpotlightCard>
      </div>
    </section>

    <!-- CTA -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <div class="surface p-8 sm:p-10" v-reveal="0">
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div>
            <h2 class="font-display font-bold text-xl mb-1.5">准备好开始了？</h2>
            <p class="text-[var(--color-text-secondary)] text-sm">5 分钟创建你的第一个 EmDash 站点。</p>
          </div>
          <div class="flex gap-2.5">
            <router-link to="/getting-started"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-md text-[13px] font-semibold"
              style="background: var(--color-accent); color: var(--color-base);">
              快速开始
            </router-link>
            <router-link to="/concepts"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-md text-[13px] font-semibold border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors">
              探索概念
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import SpotlightCard from '@/components/SpotlightCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import EmDashDivider from '@/components/EmDashDivider.vue'

const whatIs = [
  { title: '可视化内容建模', desc: '从后台 UI 定义和修改集合与字段，更改即时生效。' },
  { title: 'Live Collections', desc: '内容在运行时提供，编辑器保存后即时可见，无需重新构建。' },
  { title: '插件系统', desc: '受 WordPress 启发的钩子、存储、设置项和后台 UI 扩展，可在沙箱中隔离运行。' },
  { title: '云可移植', desc: '在 Cloudflare 或 Node.js 上运行，支持 SQLite、libSQL、PostgreSQL 和任何 S3 兼容存储。' },
]

const whatIsNot = [
  { title: '不是 Headless CMS', desc: 'EmDash 与 Astro 紧密集成，在同一部署中运行，而非作为单独服务通过 API 调用。' },
  { title: '不兼容 WordPress', desc: '它不运行 PHP 或 WordPress 插件。WordPress 内容和概念会迁移到 EmDash 等价物。' },
  { title: '不是页面构建器', desc: 'EmDash 管理结构化内容。使用 Astro 组件构建可视化布局。' },
]

const audience = [
  { role: '代理商开发者', desc: '用可复用的插件和主题快速搭建客户站点。插件在隔离上下文中运行，具有显式 API。', icon: '01', color: '78, 204, 162' },
  { role: '独立开发者', desc: '内容管理是 Astro 站点的一部分，作为一个项目部署和管理。', icon: '02', color: '212, 168, 67' },
  { role: '内容编辑', desc: '在后台面板中创建和编辑内容，无需触碰代码。', icon: '03', color: '157, 139, 196' },
  { role: 'WordPress 用户', desc: '内容与插件的迁移路径。现代工具，熟悉的概念。', icon: '04', color: '232, 130, 107' },
]

const coreConcepts = [
  { term: 'Collections', desc: '在数据库中定义的内容类型（文章、页面、产品等）。' },
  { term: 'Fields', desc: '集合的属性（标题、内容、价格等），共 17 种类型。' },
  { term: 'Taxonomies', desc: '分类系统（分类、标签、自定义分类法）。' },
  { term: 'Bylines', desc: '可复用的署名档案，用于展示作者信息与致谢。' },
  { term: 'Menus', desc: '可后台编辑的导航结构。' },
  { term: 'Widget Areas', desc: '可配置的内容区域，用于侧边栏和页脚。' },
  { term: 'Redirects', desc: '可管理的重定向规则，以及 404 日志。' },
  { term: 'Plugins', desc: '通过钩子、存储和 UI 添加功能的扩展。' },
]
</script>
