<template>
  <div
    class="spotlight surface p-5"
    @mousemove="onMove"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
function onMove(e: MouseEvent) {
  const target = e.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  target.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  target.style.setProperty('--my', `${e.clientY - rect.top}px`)
}
</script>
