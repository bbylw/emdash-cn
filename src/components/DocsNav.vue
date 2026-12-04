<template>
  <div class="flex flex-col min-h-0 h-full">
    <div class="pb-3 px-0.5">
      <label :for="searchId" class="sr-only">搜索文档章节</label>
      <div class="relative">
        <svg class="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          :id="searchId"
          v-model="query"
          type="search"
          placeholder="搜索章节"
          autocomplete="off"
          class="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-panel)] pl-8 pr-8 py-2 text-[12.5px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:outline-none"
        />
        <button
          v-if="query"
          type="button"
          class="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 inline-flex items-center justify-center rounded text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          aria-label="清除搜索"
          @click="query = ''"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <p class="sr-only" role="status" aria-live="polite">
        {{ query.trim() ? `找到 ${matchCount} 个章节` : '' }}
      </p>
    </div>

    <nav class="flex-1 overflow-y-auto pr-1" aria-label="文档章节">
      <div v-for="(group, gi) in filteredGroups" :key="group.label" class="mb-2">
        <button
          :id="groupButtonId(gi)"
          type="button"
          class="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left transition-colors hover:bg-[var(--color-panel)]"
          :aria-expanded="isGroupOpen(group.label)"
          :aria-controls="groupPanelId(gi)"
          @click="toggleGroup(group.label)"
        >
          <span class="flex-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">{{ group.label }}</span>
          <span class="font-mono text-[10px] text-[var(--color-text-muted)]">{{ group.sections.length }}</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            class="text-[var(--color-text-muted)] transition-transform duration-200"
            :class="{ 'rotate-180': isGroupOpen(group.label) }"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        <div v-show="isGroupOpen(group.label)" :id="groupPanelId(gi)" role="group" :aria-labelledby="groupButtonId(gi)" class="mt-0.5">
          <template v-for="(section, idx) in group.sections" :key="section.slug">
            <div
              v-if="section.subgroup && (idx === 0 || group.sections[idx - 1].subgroup !== section.subgroup)"
              class="px-2.5 mt-2.5 mb-1 text-[10.5px] text-[var(--color-text-muted)]"
            >
              {{ section.subgroup }}
            </div>
            <router-link
              :to="`/docs/${section.slug}`"
              class="block border-l-2 py-1.5 pl-2.5 pr-2 text-[12.5px] leading-snug transition-colors"
              :class="section.slug === currentSlug
                ? 'border-[var(--color-accent)] bg-[var(--color-elevated)] text-[var(--color-accent)]'
                : 'border-transparent text-[var(--color-text-secondary)] hover:border-[var(--color-border)] hover:text-[var(--color-text-primary)]'"
              :aria-current="section.slug === currentSlug ? 'page' : undefined"
              @click="$emit('navigate')"
            >
              {{ section.title }}
            </router-link>
          </template>
        </div>
      </div>

      <p v-if="filteredGroups.length === 0" class="px-2 py-4 text-[12px] text-[var(--color-text-muted)]">
        没有匹配的章节
      </p>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import type { DocGroup } from '@/docs/types'

const props = defineProps<{
  groups: DocGroup[]
  currentSlug: string
}>()

defineEmits<{ navigate: [] }>()

const query = ref('')
const baseId = useId()
const searchId = `${baseId}-search`
const openGroups = ref<string[]>(props.groups[0] ? [props.groups[0].label] : [])

const normalizedQuery = computed(() => query.value.trim().toLowerCase())

const filteredGroups = computed(() => {
  if (!normalizedQuery.value) return props.groups
  return props.groups
    .map((group) => ({
      ...group,
      sections: group.sections.filter((section) =>
        `${section.title} ${section.description} ${section.subgroup ?? ''} ${group.label}`
          .toLowerCase()
          .includes(normalizedQuery.value),
      ),
    }))
    .filter((group) => group.sections.length > 0)
})

const matchCount = computed(() =>
  filteredGroups.value.reduce((total, group) => total + group.sections.length, 0),
)

const activeGroup = computed(
  () => props.groups.find((group) => group.sections.some((s) => s.slug === props.currentSlug))?.label,
)

watch(
  activeGroup,
  (label) => {
    if (label && !openGroups.value.includes(label)) openGroups.value.push(label)
  },
  { immediate: true },
)

function isGroupOpen(label: string) {
  return normalizedQuery.value ? true : openGroups.value.includes(label)
}

function toggleGroup(label: string) {
  if (normalizedQuery.value) return
  openGroups.value = openGroups.value.includes(label)
    ? openGroups.value.filter((item) => item !== label)
    : [...openGroups.value, label]
}

function groupButtonId(index: number) {
  return `${baseId}-group-${index}`
}

function groupPanelId(index: number) {
  return `${baseId}-panel-${index}`
}
</script>
