<template>
  <div class="pt-14">
    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-start gap-8 xl:gap-10">
        <!-- Desktop docs navigation -->
        <aside class="hidden lg:flex flex-col w-64 shrink-0 sticky top-14 self-start h-[calc(100vh-3.5rem)] py-8 pr-1">
          <DocsNav :groups="allGroups" :current-slug="currentSlug" />
        </aside>

        <!-- Main column -->
        <div class="flex-1 min-w-0 pb-10">
          <!-- Mobile chapter bar -->
          <div class="lg:hidden sticky top-14 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-2 mb-5 flex items-center justify-between gap-3 border-b border-[var(--color-border-soft)] bg-[color-mix(in_srgb,var(--color-base)_88%,transparent)] backdrop-blur-md">
            <div class="min-w-0">
              <p class="font-mono text-[9px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {{ currentSection ? currentGroup : '文档中心' }}
              </p>
              <p class="text-[13px] font-semibold truncate">
                {{ currentSection ? currentSection.title : '全部文档' }}
              </p>
            </div>
            <button
              type="button"
              class="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-2.5 py-1.5 text-[12px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-muted)] transition-colors"
              :aria-expanded="drawerOpen"
              aria-controls="docs-mobile-nav"
              @click="openDrawer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              目录
            </button>
          </div>

          <!-- Docs landing -->
          <div v-if="!currentSection" class="py-4 lg:py-8 max-w-4xl">
            <div class="eyebrow mb-3">文档中心</div>
            <h1 class="font-display font-bold text-[2rem] sm:text-[2.4rem] tracking-tight leading-[1.1] mb-4">
              从第一篇内容到插件发布
            </h1>
            <p class="text-[15px] text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mb-6">
              EmDash 的完整文档，涵盖安装与升级、内容建模、插件开发、主题、部署和 API 参考。
            </p>

            <div class="flex flex-wrap items-center gap-2 mb-8">
              <router-link
                v-for="link in quickLinks"
                :key="link.path"
                :to="link.path"
                class="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-[12px] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors"
              >
                {{ link.label }}
              </router-link>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <section
                v-for="group in allGroups"
                :key="group.label"
                class="surface p-4"
                :aria-labelledby="`group-${group.label}`"
              >
                <div class="flex items-baseline justify-between gap-3 mb-2">
                  <h2 :id="`group-${group.label}`" class="font-display font-bold text-[15px]">{{ group.label }}</h2>
                  <span class="font-mono text-[10px] text-[var(--color-text-muted)]">{{ group.sections.length }} 节</span>
                </div>
                <ul class="space-y-0.5">
                  <li v-for="section in group.sections.slice(0, 4)" :key="section.slug">
                    <router-link
                      :to="`/docs/${section.slug}`"
                      class="block py-1 text-[12.5px] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      {{ section.title }}
                    </router-link>
                  </li>
                </ul>
                <router-link
                  :to="`/docs/${group.sections[0].slug}`"
                  class="mt-2 inline-block text-[11px] font-medium text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
                >
                  从第一节开始
                </router-link>
              </section>
            </div>
          </div>

          <!-- Chapter -->
          <template v-else>
            <nav aria-label="面包屑" class="mb-4 pt-2 lg:pt-6">
              <ol class="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--color-text-muted)]">
                <li>
                  <router-link to="/docs" class="hover:text-[var(--color-text-primary)] transition-colors">文档</router-link>
                </li>
                <li aria-hidden="true">/</li>
                <li>{{ currentGroup }}</li>
                <li aria-hidden="true">/</li>
                <li class="text-[var(--color-text-secondary)]" aria-current="page">{{ currentSection.title }}</li>
              </ol>
            </nav>

            <article class="max-w-3xl">
              <h1
                ref="articleHeading"
                tabindex="-1"
                class="font-display font-bold text-[1.9rem] sm:text-[2.3rem] tracking-tight leading-[1.1] mb-3 focus:outline-none"
              >
                {{ currentSection.title }}
              </h1>
              <p class="text-[15px] text-[var(--color-text-secondary)] leading-relaxed mb-8">
                {{ currentSection.description }}
              </p>

              <div class="space-y-5">
                <template v-for="(block, i) in currentSection.blocks" :key="i">
                  <p v-if="block.type === 'p'" class="text-[14px] text-[var(--color-text-secondary)] leading-[1.85]">
                    {{ block.text }}
                  </p>

                  <h2
                    v-else-if="block.type === 'h2'"
                    :id="headingId(i)"
                    class="scroll-mt-24 font-display font-bold text-lg pt-3 text-[var(--color-text-primary)]"
                  >
                    {{ block.text }}
                  </h2>

                  <h3
                    v-else-if="block.type === 'h3'"
                    :id="headingId(i)"
                    class="scroll-mt-24 font-display font-semibold text-[15px] pt-1 text-[var(--color-text-primary)]"
                  >
                    {{ block.text }}
                  </h3>

                  <ul v-else-if="block.type === 'ul'" class="space-y-2">
                    <li v-for="(item, j) in block.items" :key="j" class="flex gap-2.5 text-[14px] text-[var(--color-text-secondary)] leading-relaxed">
                      <span class="text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true">—</span>
                      <span>{{ item }}</span>
                    </li>
                  </ul>

                  <TerminalWindow
                    v-else-if="block.type === 'code'"
                    :code="block.code"
                    :lang="block.lang"
                    :title="block.title"
                  />

                  <div
                    v-else-if="block.type === 'note'"
                    class="rounded-lg border px-4 py-3 text-[13px] leading-relaxed"
                    :class="block.tone === 'warn'
                      ? 'border-[var(--color-coral)]/30 bg-[var(--color-coral)]/5 text-[var(--color-text-secondary)]'
                      : 'border-[var(--color-accent)]/25 bg-[var(--color-accent)]/5 text-[var(--color-text-secondary)]'"
                  >
                    <div v-if="block.title" class="font-display font-semibold text-[12px] mb-1" :class="block.tone === 'warn' ? 'text-[var(--color-coral)]' : 'text-[var(--color-accent)]'">
                      {{ block.title }}
                    </div>
                    {{ block.text }}
                  </div>

                  <div
                    v-else-if="block.type === 'table'"
                    role="region"
                    aria-label="表格，可横向滚动"
                    tabindex="0"
                    class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)]"
                  >
                    <table class="w-full min-w-[560px] text-[13px]">
                      <thead>
                        <tr class="border-b border-[var(--color-border)]">
                          <th
                            v-for="h in block.headers"
                            :key="h"
                            class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider whitespace-nowrap"
                          >
                            {{ h }}
                          </th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-[var(--color-border-soft)]">
                        <tr v-for="(row, r) in block.rows" :key="r" class="hover:bg-[var(--color-panel)]">
                          <td v-for="(cell, c) in row" :key="c" class="py-2 px-4 text-[var(--color-text-secondary)] align-top">
                            {{ cell }}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </template>
              </div>

              <!-- Prev / next -->
              <div class="flex flex-col sm:flex-row gap-3 mt-12 pt-6 border-t border-[var(--color-border-soft)]">
                <router-link
                  v-if="prevSection"
                  :to="`/docs/${prevSection.slug}`"
                  class="surface p-4 flex-1 group hover:border-[var(--color-accent)]/50 transition-colors"
                  :aria-label="`上一节：${prevSection.title}`"
                >
                  <div class="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-1">上一节</div>
                  <div class="text-[13px] font-semibold group-hover:text-[var(--color-accent)] transition-colors">{{ prevSection.title }}</div>
                </router-link>
                <router-link
                  v-if="nextSection"
                  :to="`/docs/${nextSection.slug}`"
                  class="surface p-4 flex-1 sm:text-right group hover:border-[var(--color-accent)]/50 transition-colors"
                  :aria-label="`下一节：${nextSection.title}`"
                >
                  <div class="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-1">下一节</div>
                  <div class="text-[13px] font-semibold group-hover:text-[var(--color-accent)] transition-colors">{{ nextSection.title }}</div>
                </router-link>
              </div>
            </article>
          </template>
        </div>

        <!-- On this page -->
        <aside v-if="currentSection && toc.length" class="hidden xl:block w-48 shrink-0 sticky top-14 self-start max-h-[calc(100vh-3.5rem)] overflow-y-auto py-10">
          <nav aria-label="本页目录">
            <p class="eyebrow mb-3">本页目录</p>
            <ul class="border-l border-[var(--color-border-soft)]">
              <li v-for="heading in toc" :key="heading.id">
                <a
                  :href="`#${heading.id}`"
                  class="block -ml-px border-l py-1 text-[12px] leading-snug transition-colors"
                  :class="[
                    heading.level === 3 ? 'pl-5' : 'pl-3',
                    activeHeading === heading.id
                      ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                      : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
                  ]"
                >
                  {{ heading.text }}
                </a>
              </li>
            </ul>
            <button
              type="button"
              class="mt-5 text-[11px] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
              @click="scrollToTop"
            >
              回到顶部
            </button>
          </nav>
        </aside>
      </div>
    </div>

    <!-- Mobile docs drawer -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="drawerOpen" class="fixed inset-0 z-[60] lg:hidden">
          <div class="absolute inset-0 bg-black/60" aria-hidden="true" @click="closeDrawer" />
          <div
            id="docs-mobile-nav"
            ref="drawerRef"
            role="dialog"
            aria-modal="true"
            aria-label="文档章节"
            class="absolute inset-y-0 left-0 flex flex-col w-[88%] max-w-sm border-r border-[var(--color-border)] bg-[var(--color-base)] p-4"
            @keydown="onDrawerKeydown"
          >
            <div class="flex items-center justify-between mb-3">
              <span class="font-display font-semibold text-sm">文档目录</span>
              <button
                ref="drawerCloseButton"
                type="button"
                class="inline-flex items-center justify-center w-8 h-8 rounded-md text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-elevated)] transition-colors"
                aria-label="关闭文档目录"
                @click="closeDrawer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <DocsNav
              :groups="allGroups"
              :current-slug="currentSlug"
              class="flex-1 min-h-0"
              @navigate="closeDrawer"
            />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import TerminalWindow from '@/components/TerminalWindow.vue'
import DocsNav from '@/components/DocsNav.vue'
import { allGroups } from '@/docs'
import type { DocSection } from '@/docs/types'

const route = useRoute()

const flatSections = computed(() =>
  allGroups.flatMap((group) =>
    group.sections.map((section) => ({ ...section, group: group.label })),
  ),
)

const currentSlug = computed(() => {
  const raw = route.params.slug
  const slug = Array.isArray(raw) ? raw.join('/') : (raw ?? '')
  return slug && flatSections.value.some((section) => section.slug === slug) ? slug : ''
})

const currentSection = computed<DocSection | undefined>(() =>
  flatSections.value.find((section) => section.slug === currentSlug.value),
)

const currentGroup = computed(
  () => flatSections.value.find((section) => section.slug === currentSlug.value)?.group ?? '',
)

const currentIndex = computed(() =>
  flatSections.value.findIndex((section) => section.slug === currentSlug.value),
)

const prevSection = computed(() =>
  currentIndex.value > 0 ? flatSections.value[currentIndex.value - 1] : undefined,
)

const nextSection = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < flatSections.value.length - 1
    ? flatSections.value[currentIndex.value + 1]
    : undefined,
)

const quickLinks = [
  { label: '快速开始', path: '/docs/getting-started' },
  { label: '升级到 EmDash 1.0', path: '/docs/upgrade-to-v1' },
  { label: '插件打包与发布', path: '/docs/plugins/creating-plugins/publishing' },
  { label: '站点迁移', path: '/docs/guides/site-transfer' },
  { label: '部署到 Cloudflare', path: '/docs/deployment/cloudflare' },
]

const toc = computed(() =>
  (currentSection.value?.blocks ?? [])
    .map((block, index) => {
      if (block.type !== 'h2' && block.type !== 'h3') return null
      return {
        id: headingId(index),
        text: block.text,
        level: block.type === 'h2' ? 2 : 3,
      }
    })
    .filter((item): item is { id: string; text: string; level: number } => item !== null),
)

function headingId(index: number) {
  const prefix = currentSlug.value.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `${prefix}-${index}`
}

const activeHeading = ref('')
let headingObserver: IntersectionObserver | null = null

function setupHeadingObserver() {
  headingObserver?.disconnect()
  activeHeading.value = ''
  nextTick(() => {
    if (!toc.value.length) return
    const elements = toc.value
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null)
    if (!elements.length) return

    headingObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (!visible.length) return
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        activeHeading.value = visible[0].target.id
      },
      { rootMargin: '-96px 0px -65% 0px' },
    )
    elements.forEach((element) => headingObserver?.observe(element))
  })
}

watch(toc, setupHeadingObserver)
onMounted(setupHeadingObserver)
onUnmounted(() => {
  headingObserver?.disconnect()
  document.body.style.overflow = ''
})

const articleHeading = ref<HTMLElement | null>(null)
const drawerOpen = ref(false)
const drawerRef = ref<HTMLElement | null>(null)
const drawerCloseButton = ref<HTMLButtonElement | null>(null)
let lastFocused: HTMLElement | null = null

function openDrawer() {
  lastFocused = document.activeElement as HTMLElement | null
  drawerOpen.value = true
  document.body.style.overflow = 'hidden'
  nextTick(() => drawerCloseButton.value?.focus())
}

function closeDrawer() {
  if (!drawerOpen.value) return
  drawerOpen.value = false
  document.body.style.overflow = ''
  lastFocused?.focus()
}

function onDrawerKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeDrawer()
    return
  }
  if (event.key !== 'Tab' || !drawerRef.value) return

  const focusable = Array.from(
    drawerRef.value.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((element) => element.offsetParent !== null)
  if (!focusable.length) return

  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(
  currentSection,
  (section) => {
    document.title = section ? `${section.title} — EmDash 文档` : '文档 — EmDash'
  },
  { immediate: true },
)

watch(currentSlug, (slug) => {
  closeDrawer()
  if (!slug) return
  nextTick(() => articleHeading.value?.focus({ preventScroll: true }))
})
</script>
