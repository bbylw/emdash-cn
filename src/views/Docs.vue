<template>
  <div class="pt-14">
    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-start gap-10">
        <!-- Sidebar -->
        <aside class="hidden lg:block w-60 shrink-0 py-8 sticky top-14 self-start max-h-[calc(100vh-3.5rem)] overflow-y-auto pr-2">
          <div v-for="group in allGroups" :key="group.label" class="mb-6">
            <div class="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-2 px-2">{{ group.label }}</div>
            <template v-for="(section, idx) in group.sections" :key="section.slug">
              <div
                v-if="section.subgroup && (idx === 0 || group.sections[idx - 1].subgroup !== section.subgroup)"
                class="text-[11px] text-[var(--color-text-muted)] px-2 mt-3 mb-1"
              >
                {{ section.subgroup }}
              </div>
              <router-link
                :to="`/docs/${section.slug}`"
                class="block px-2 py-1.5 rounded text-[12.5px] leading-snug transition-colors"
                :class="section.slug === currentSlug
                  ? 'text-[var(--color-accent)] bg-[var(--color-elevated)]'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-panel)]'"
              >
                {{ section.title }}
              </router-link>
            </template>
          </div>
        </aside>

        <!-- Content -->
        <div class="flex-1 min-w-0 py-8 lg:pl-4">
          <!-- Mobile picker -->
          <div class="lg:hidden mb-6">
            <label class="eyebrow block mb-2">文档章节</label>
            <select
              :value="currentSlug"
              class="w-full bg-[var(--color-panel)] border border-[var(--color-border)] rounded-md px-3 py-2 text-[13px] text-[var(--color-text-primary)]"
              @change="onSelect"
            >
              <option v-for="item in flatSections" :key="item.slug" :value="item.slug">
                {{ item.group }} / {{ item.title }}
              </option>
            </select>
          </div>

          <div v-if="currentSection" :key="currentSection.slug" class="max-w-3xl">
            <div class="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
              {{ currentGroup }}<span class="mx-1.5">/</span>{{ currentSection.title }}
            </div>
            <h1 class="font-display font-bold text-[1.9rem] sm:text-[2.3rem] tracking-tight leading-[1.1] mb-3">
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

                <h2 v-else-if="block.type === 'h2'" class="font-display font-bold text-lg pt-3 text-[var(--color-text-primary)]">
                  {{ block.text }}
                </h2>

                <h3 v-else-if="block.type === 'h3'" class="font-display font-semibold text-[15px] pt-1 text-[var(--color-text-primary)]">
                  {{ block.text }}
                </h3>

                <ul v-else-if="block.type === 'ul'" class="space-y-2">
                  <li v-for="(item, j) in block.items" :key="j" class="flex gap-2.5 text-[14px] text-[var(--color-text-secondary)] leading-relaxed">
                    <span class="text-[var(--color-accent)] shrink-0 mt-0.5">—</span>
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

                <div v-else-if="block.type === 'table'" class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)]">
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
                class="surface p-4 flex-1 group"
              >
                <div class="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-1">上一节</div>
                <div class="text-[13px] font-semibold group-hover:text-[var(--color-accent)] transition-colors">{{ prevSection.title }}</div>
              </router-link>
              <router-link
                v-if="nextSection"
                :to="`/docs/${nextSection.slug}`"
                class="surface p-4 flex-1 text-right group"
              >
                <div class="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-1">下一节</div>
                <div class="text-[13px] font-semibold group-hover:text-[var(--color-accent)] transition-colors">{{ nextSection.title }}</div>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TerminalWindow from '@/components/TerminalWindow.vue'
import { allGroups } from '@/docs'
import type { DocSection } from '@/docs/types'

const route = useRoute()
const router = useRouter()

const flatSections = computed(() =>
  allGroups.flatMap((group) =>
    group.sections.map((section) => ({ ...section, group: group.label })),
  ),
)

const currentSlug = computed(() => {
  const raw = route.params.slug
  const slug = Array.isArray(raw) ? raw.join('/') : (raw ?? '')
  if (slug && flatSections.value.some((s) => s.slug === slug)) return slug
  return flatSections.value[0]?.slug ?? ''
})

const currentSection = computed<DocSection | undefined>(() =>
  flatSections.value.find((s) => s.slug === currentSlug.value),
)

const currentGroup = computed(() => {
  const found = flatSections.value.find((s) => s.slug === currentSlug.value)
  return found?.group ?? ''
})

const currentIndex = computed(() =>
  flatSections.value.findIndex((s) => s.slug === currentSlug.value),
)

const prevSection = computed(() =>
  currentIndex.value > 0 ? flatSections.value[currentIndex.value - 1] : undefined,
)

const nextSection = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < flatSections.value.length - 1
    ? flatSections.value[currentIndex.value + 1]
    : undefined,
)

function onSelect(event: Event) {
  const value = (event.target as HTMLSelectElement).value
  router.push(`/docs/${value}`)
}

watch(
  currentSection,
  (section) => {
    document.title = section ? `${section.title} — EmDash 文档` : '文档 — EmDash'
  },
  { immediate: true },
)
</script>
