<template>
  <footer class="relative z-10 border-t border-[var(--color-border-soft)] mt-24">
    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-10">
        <!-- Brand -->
        <div class="col-span-2">
          <div class="flex items-center gap-2 mb-4">
            <span class="font-display font-bold text-xl text-[var(--color-accent)] leading-none" aria-hidden="true">—</span>
            <span class="font-display font-semibold text-base">EmDash</span>
          </div>
          <p class="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-xs">
            基于 Astro 构建的全栈 TypeScript CMS。沙箱化插件，结构化内容，随处可运行。
          </p>
        </div>

        <!-- Link groups -->
        <nav v-for="group in linkGroups" :key="group.title" :aria-label="group.title">
          <h3 class="eyebrow mb-3">{{ group.title }}</h3>
          <ul class="space-y-2">
            <li v-for="link in group.links" :key="link.label">
              <a
                v-if="link.external"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
              >
                {{ link.label }}<span class="sr-only">（在新窗口打开）</span>
              </a>
              <router-link
                v-else
                :to="link.href"
                class="text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
              >
                {{ link.label }}
              </router-link>
            </li>
          </ul>
        </nav>
      </div>

      <div class="hairline pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p class="text-[11px] font-mono text-[var(--color-text-muted)]">
          EmDash 已稳定并可用于生产环境
        </p>
        <div class="flex items-center gap-3 text-[11px] font-mono text-[var(--color-text-muted)]">
          <span>MIT</span>
          <span class="text-[var(--color-border)]" aria-hidden="true">—</span>
          <a href="https://github.com/emdash-cms/emdash" target="_blank" rel="noopener noreferrer" class="hover:text-[var(--color-accent)] transition-colors">
            GitHub<span class="sr-only">（在新窗口打开）</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const linkGroups = [
  {
    title: '文档',
    links: [
      { label: '文档中心', href: '/docs', external: false },
      { label: '快速开始', href: '/getting-started', external: false },
      { label: '升级到 EmDash 1.0', href: '/docs/upgrade-to-v1', external: false },
      { label: '核心概念', href: '/concepts', external: false },
    ],
  },
  {
    title: '开发',
    links: [
      { label: '插件系统', href: '/plugins', external: false },
      { label: '插件开发', href: '/docs/plugins/creating-plugins/choosing-a-format', external: false },
      { label: '主题', href: '/docs/themes/overview', external: false },
      { label: '部署指南', href: '/deployment', external: false },
    ],
  },
  {
    title: '参考',
    links: [
      { label: 'API 参考', href: '/reference', external: false },
      { label: '配置', href: '/docs/reference/configuration', external: false },
      { label: 'CLI 命令', href: '/docs/reference/cli', external: false },
      { label: 'REST API', href: '/docs/reference/rest-api', external: false },
    ],
  },
  {
    title: '资源',
    links: [
      { label: 'GitHub', href: 'https://github.com/emdash-cms/emdash', external: true },
      { label: '官方文档', href: 'https://docs.emdashcms.com/', external: true },
      { label: 'Astro', href: 'https://astro.build/', external: true },
      { label: 'Cloudflare', href: 'https://www.cloudflare.com/', external: true },
    ],
  },
]
</script>
