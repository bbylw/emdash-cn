<template>
  <header
    ref="navRef"
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="{ 'nav-glass': scrolled }"
  >
    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-14">
        <!-- Logo: the em dash mark -->
        <router-link to="/" class="flex items-center gap-2.5 group">
          <span class="font-display font-bold text-2xl text-[var(--color-accent)] leading-none transition-transform group-hover:scale-110">—</span>
          <span class="font-display font-semibold text-base tracking-tight text-[var(--color-text-primary)]">EmDash</span>
        </router-link>

        <!-- Desktop nav -->
        <nav class="hidden md:flex items-center gap-0">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="px-2 lg:px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors duration-200"
            :class="isActive(item.path) ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'"
          >
            {{ item.label }}
          </router-link>
        </nav>

        <!-- Right actions -->
        <div class="flex items-center gap-2">
          <a
            href="https://github.com/emdash-cms/emdash"
            target="_blank"
            rel="noopener"
            class="hidden sm:flex items-center gap-1.5 text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.422 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.239-.009-.864-.014-1.696-2.782.604-3.37-1.342-3.37-1.342-.454-1.156-1.109-1.465-1.109-1.465-.907-.621.068-.608.068-.608 1.003.07 1.532 1.032 1.532 1.032.892 1.53 2.339 1.088 2.91.832.092-.647.349-1.088.635-1.339-2.22-.253-4.555-1.111-4.555-4.943 0-1.092.39-1.984 1.031-2.684-.104-.253-.447-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.91-1.294 2.75-1.025 2.75-1.025.545 1.377.202 2.394.098 2.647.64.7 1.03 1.592 1.03 2.684 0 3.842-2.339 4.687-4.566 4.935.359.31.679.921.679 1.856 0 1.34-.012 2.424-.012 2.752 0 .268.18.579.688.48C19.137 20.18 22 16.436 22 12.017 22 6.484 17.523 2 12 2z"/></svg>
            <span>GitHub</span>
          </a>
          <a
            href="https://www.npmjs.com/package/emdash"
            target="_blank"
            rel="noopener"
            class="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
          >
            npm i emdash
          </a>

          <!-- Mobile menu button -->
          <button
            class="md:hidden p-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            @click="mobileOpen = !mobileOpen"
            aria-label="菜单"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path v-if="!mobileOpen" d="M3 6h18M3 12h18M3 18h18" />
              <path v-else d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile nav -->
      <Transition name="page">
        <nav v-if="mobileOpen" class="md:hidden pb-3 pt-1 border-t border-[var(--color-border-soft)]">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="block px-3 py-2 text-[13px] font-medium rounded-md transition-colors"
            :class="isActive(item.path) ? 'text-[var(--color-accent)] bg-[var(--color-elevated)]' : 'text-[var(--color-text-secondary)]'"
            @click="mobileOpen = false"
          >
            {{ item.label }}
          </router-link>
        </nav>
      </Transition>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const scrolled = ref(false)
const mobileOpen = ref(false)

const navItems = [
  { path: '/', label: '首页' },
  { path: '/introduction', label: '介绍' },
  { path: '/getting-started', label: '快速开始' },
  { path: '/docs', label: '文档' },
  { path: '/concepts', label: '核心概念' },
  { path: '/plugins', label: '插件系统' },
  { path: '/deployment', label: '部署指南' },
  { path: '/reference', label: 'API 参考' },
]

function isActive(path: string) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function onScroll() {
  scrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>
