<template>
  <div class="mb-10" :class="center ? 'text-center' : ''">
    <div v-if="eyebrow" class="eyebrow mb-3" :class="center ? 'flex justify-center' : ''">
      {{ eyebrow }}
    </div>
    <h2 class="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--color-text-primary)] mb-2 leading-tight">
      {{ title }}
    </h2>
    <p v-if="description" class="text-[var(--color-text-secondary)] text-sm leading-relaxed max-w-xl" :class="center ? 'mx-auto' : ''">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  title: string
  description?: string
  center?: boolean
}>(), {
  center: false,
  description: '',
  eyebrow: '',
})
</script>
