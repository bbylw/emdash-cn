<template>
  <footer class="relative z-10 border-t border-[var(--color-border-soft)] mt-24">
    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
        <!-- Brand -->
        <div class="col-span-2">
          <div class="flex items-center gap-2 mb-4">
            <span class="font-display font-bold text-xl text-[var(--color-accent)] leading-none">—</span>
            <span class="font-display font-semibold text-base">EmDash</span>
          </div>
          <p class="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-xs">
            基于 Astro 构建的全栈 TypeScript CMS。沙箱化插件，结构化内容，随处可运行。
          </p>
        </div>

        <!-- Links -->
        <div v-for="group in linkGroups" :key="group.title">
          <h4 class="eyebrow mb-3">{{ group.title }}</h4>
          <ul class="space-y-2">
            <li v-for="link in group.links" :key="link.label">
              <a
                v-if="link.external"
                :href="link.href"
                target="_blank"
                rel="noopener"
                class="text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
              >{{ link.label }}</a>
              <router-link
                v-else
                :to="link.href"
                class="text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
              >{{ link.label }}</router-link>
            </li>
          </ul>
        </div>
      </div>

      <div class="hairline pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p class="text-[11px] font-mono text-[var(--color-text-muted)]">
          EmDash 已稳定并可用于生产环境
        </p>
        <div class="flex items-center gap-3 text-[11px] font-mono text-[var(--color-text-muted)]">
          <span>MIT</span>
          <span class="text-[var(--color-border)]">—</span>
          <a href="https://github.com/emdash-cms/emdash" target="_blank" rel="noopener" class="hover:text-[var(--color-accent)] transition-colors">GitHub</a>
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
      { label: '文档', href: '/docs', external: false },
      { label: '介绍', href: '/introduction', external: false },
      { label: '快速开始', href: '/getting-started', external: false },
      { label: '核心概念', href: '/concepts', external: false },
      { label: 'API 参考', href: '/reference', external: false },
    ],
  },
  {
    title: '开发',
    links: [
      { label: '插件系统', href: '/plugins', external: false },
      { label: '部署指南', href: '/deployment', external: false },
      { label: 'GitHub', href: 'https://github.com/emdash-cms/emdash', external: true },
      { label: '官方文档', href: 'https://docs.emdashcms.com/', external: true },
    ],
  },
  {
    title: '资源',
    links: [
      { label: 'Cloudflare', href: 'https://www.cloudflare.com/', external: true },
      { label: 'Astro', href: 'https://astro.build/', external: true },
      { label: 'Portable Text', href: 'https://www.portabletext.org/', external: true },
    ],
  },
]
</script>
