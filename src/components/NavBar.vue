<template>
  <header ref="headerRef" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300" :class="{ 'nav-glass': scrolled }">
    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-14 gap-4">
        <router-link to="/" class="flex items-center gap-2.5 group shrink-0" aria-label="EmDash 首页">
          <span class="font-display font-bold text-2xl text-[var(--color-accent)] leading-none transition-transform group-hover:scale-110" aria-hidden="true">—</span>
          <span class="font-display font-semibold text-base tracking-tight text-[var(--color-text-primary)]">EmDash</span>
        </router-link>

        <nav class="hidden md:flex items-center gap-0.5" aria-label="主导航">
          <router-link
            v-for="item in navStart"
            :key="item.path"
            :to="item.path"
            class="relative px-2 lg:px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors duration-200"
            :class="isActive(item.path) ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'"
            :aria-current="isActive(item.path) ? 'page' : undefined"
          >
            {{ item.label }}
            <span
              v-if="isActive(item.path)"
              class="pointer-events-none absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[var(--color-accent)]"
              aria-hidden="true"
            />
          </router-link>

          <div ref="docsWrapRef" class="relative">
            <div class="flex items-center">
              <router-link
                to="/docs"
                class="relative px-2 lg:px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors duration-200"
                :class="isActive('/docs') ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'"
                :aria-current="isActive('/docs') ? 'page' : undefined"
              >
                文档
                <span
                  v-if="isActive('/docs')"
                  class="pointer-events-none absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[var(--color-accent)]"
                  aria-hidden="true"
                />
              </router-link>
              <button
                ref="docsButtonRef"
                type="button"
                class="p-1 -ml-1 rounded text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
                :class="{ 'text-[var(--color-accent)]': docsOpen }"
                :aria-expanded="docsOpen"
                aria-controls="docs-menu"
                :aria-label="docsOpen ? '收起文档菜单' : '展开文档菜单'"
                @click="toggleDocs"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" :class="{ 'rotate-180': docsOpen }" class="transition-transform duration-200" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            </div>

            <Transition name="menu">
              <div
                v-if="docsOpen"
                id="docs-menu"
                class="absolute left-0 top-full mt-2 w-[590px] max-w-[calc(100vw-2rem)] rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)] p-5 shadow-2xl"
              >
                <div class="grid grid-cols-3 gap-6">
                  <div v-for="column in docsMenu" :key="column.title">
                    <p class="eyebrow mb-2.5">{{ column.title }}</p>
                    <ul class="space-y-0.5">
                      <li v-for="link in column.links" :key="link.path">
                        <router-link
                          :to="link.path"
                          class="block rounded-md px-2 py-1.5 text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-elevated)] transition-colors"
                          :aria-current="route.path === link.path ? 'page' : undefined"
                        >
                          {{ link.label }}
                        </router-link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div class="mt-4 pt-4 border-t border-[var(--color-border-soft)] flex items-center justify-between gap-4">
                  <span class="text-[11px] text-[var(--color-text-muted)]">95 个章节，覆盖入门到插件发布</span>
                  <router-link to="/docs" class="text-[12px] font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-soft)]">
                    浏览全部文档
                  </router-link>
                </div>
              </div>
            </Transition>
          </div>

          <router-link
            v-for="item in navEnd"
            :key="item.path"
            :to="item.path"
            class="relative px-2 lg:px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors duration-200"
            :class="isActive(item.path) ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'"
            :aria-current="isActive(item.path) ? 'page' : undefined"
          >
            {{ item.label }}
            <span
              v-if="isActive(item.path)"
              class="pointer-events-none absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[var(--color-accent)]"
              aria-hidden="true"
            />
          </router-link>
        </nav>

        <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href="https://github.com/emdash-cms/emdash"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-md text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-elevated)] transition-colors"
            aria-label="GitHub 仓库（在新窗口打开）"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.422 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.239-.009-.864-.014-1.696-2.782.604-3.37-1.342-3.37-1.342-.454-1.156-1.109-1.465-1.109-1.465-.907-.621.068-.608.068-.608 1.003.07 1.532 1.032 1.532 1.032.892 1.53 2.339 1.088 2.91.832.092-.647.349-1.088.635-1.339-2.22-.253-4.555-1.111-4.555-4.943 0-1.092.39-1.984 1.031-2.684-.104-.253-.447-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.91-1.294 2.75-1.025 2.75-1.025.545 1.377.202 2.394.098 2.647.64.7 1.03 1.592 1.03 2.684 0 3.842-2.339 4.687-4.566 4.935.359.31.679.921.679 1.856 0 1.34-.012 2.424-.012 2.752 0 .268.18.579.688.48C19.137 20.18 22 16.436 22 12.017 22 6.484 17.523 2 12 2z"/></svg>
          </a>

          <router-link
            to="/getting-started"
            class="hidden sm:inline-flex items-center rounded-md px-3 py-1.5 text-[12px] font-semibold transition-colors"
            style="background: var(--color-accent); color: var(--color-base);"
          >
            快速开始
          </router-link>

          <button
            ref="mobileButtonRef"
            type="button"
            class="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-elevated)] transition-colors"
            :aria-expanded="mobileOpen"
            aria-controls="mobile-nav"
            :aria-label="mobileOpen ? '关闭菜单' : '打开菜单'"
            @click="toggleMobile"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path v-if="!mobileOpen" d="M3 6h18M3 12h18M3 18h18" />
              <path v-else d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>

      <Transition name="menu">
        <nav
          v-if="mobileOpen"
          id="mobile-nav"
          class="md:hidden -mx-4 sm:-mx-6 px-4 sm:px-6 h-[calc(100vh-3.5rem)] overflow-y-auto pb-5 pt-2 border-t border-b border-[var(--color-border-soft)] bg-[var(--color-base)] shadow-2xl"
          aria-label="移动端主导航"
        >
          <router-link
            v-for="item in primaryItems"
            :key="item.path"
            :to="item.path"
            class="flex items-center justify-between px-3 py-3 text-sm font-medium rounded-md transition-colors"
            :class="isActive(item.path) ? 'text-[var(--color-accent)] bg-[var(--color-elevated)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'"
            :aria-current="isActive(item.path) ? 'page' : undefined"
          >
            {{ item.label }}
            <span v-if="isActive(item.path)" class="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
          </router-link>

          <p class="eyebrow px-3 mt-5 mb-1">入门</p>
          <router-link
            v-for="link in mobileSecondary"
            :key="link.path"
            :to="link.path"
            class="block px-3 py-2.5 text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] rounded-md transition-colors"
          >
            {{ link.label }}
          </router-link>

          <div class="mt-5 px-3 pt-4 border-t border-[var(--color-border-soft)] space-y-2">
            <router-link
              to="/getting-started"
              class="flex items-center justify-center rounded-md px-3 py-2.5 text-[13px] font-semibold"
              style="background: var(--color-accent); color: var(--color-base);"
            >
              快速开始
            </router-link>
            <a
              href="https://github.com/emdash-cms/emdash"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center justify-center gap-2 rounded-md px-3 py-2.5 text-[13px] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              GitHub 仓库
              <span class="sr-only">（在新窗口打开）</span>
            </a>
          </div>
        </nav>
      </Transition>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const scrolled = ref(false)
const docsOpen = ref(false)
const mobileOpen = ref(false)

const headerRef = ref<HTMLElement | null>(null)
const docsWrapRef = ref<HTMLElement | null>(null)
const docsButtonRef = ref<HTMLButtonElement | null>(null)
const mobileButtonRef = ref<HTMLButtonElement | null>(null)

const navStart = [{ path: '/', label: '首页' }]
const navEnd = [
  { path: '/plugins', label: '插件' },
  { path: '/deployment', label: '部署' },
  { path: '/reference', label: 'API 参考' },
]
const primaryItems = [...navStart, { path: '/docs', label: '文档' }, ...navEnd]

const docsMenu = [
  {
    title: '入门',
    links: [
      { label: '文档中心', path: '/docs' },
      { label: '快速开始', path: '/getting-started' },
      { label: '核心概念', path: '/concepts' },
      { label: '为什么选择 EmDash', path: '/introduction' },
    ],
  },
  {
    title: '深入',
    links: [
      { label: '使用指南', path: '/docs/guides/create-a-blog' },
      { label: '插件开发', path: '/docs/plugins/creating-plugins/choosing-a-format' },
      { label: '主题', path: '/docs/themes/overview' },
    ],
  },
  {
    title: '平台',
    links: [
      { label: '部署指南', path: '/deployment' },
      { label: '配置参考', path: '/docs/reference/configuration' },
      { label: 'API 参考', path: '/reference' },
      { label: '升级到 EmDash 1.0', path: '/docs/upgrade-to-v1' },
    ],
  },
]

const mobileSecondary = [
  { path: '/getting-started', label: '快速开始' },
  { path: '/concepts', label: '核心概念' },
  { path: '/introduction', label: '为什么选择 EmDash' },
  { path: '/docs/upgrade-to-v1', label: '升级到 EmDash 1.0' },
]

function isActive(path: string) {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}

function toggleDocs() {
  docsOpen.value = !docsOpen.value
  if (docsOpen.value) mobileOpen.value = false
}

function toggleMobile() {
  mobileOpen.value = !mobileOpen.value
  if (mobileOpen.value) docsOpen.value = false
}

function closeMenus(returnFocus = false) {
  if (docsOpen.value) {
    docsOpen.value = false
    if (returnFocus) docsButtonRef.value?.focus()
  }
  if (mobileOpen.value) {
    mobileOpen.value = false
    if (returnFocus) mobileButtonRef.value?.focus()
  }
}

function onDocumentPointerDown(event: PointerEvent) {
  const target = event.target as Node
  if (docsOpen.value && docsWrapRef.value && !docsWrapRef.value.contains(target)) {
    docsOpen.value = false
  }
  if (mobileOpen.value && headerRef.value && !headerRef.value.contains(target)) {
    mobileOpen.value = false
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenus(true)
}

function onScroll() {
  scrolled.value = window.scrollY > 20
}

watch(
  () => route.fullPath,
  () => closeMenus(),
)

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('pointerdown', onDocumentPointerDown)
  document.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  document.removeEventListener('keydown', onKeydown)
})
</script>
