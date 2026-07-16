<template>
  <div class="min-h-screen relative">
    <div class="noise-overlay" />
    <!-- Ambient glow -->
    <div
      class="ambient-glow"
      style="
        top: -150px; left: -80px; width: 500px; height: 500px;
        background: radial-gradient(circle, rgba(212, 168, 67, 0.04), transparent 70%);
        filter: blur(50px);
      "
    />
    <div
      class="ambient-glow"
      style="
        top: 200px; right: -150px; width: 450px; height: 450px;
        background: radial-gradient(circle, rgba(78, 204, 162, 0.03), transparent 70%);
        filter: blur(50px);
      "
    />

    <NavBar />

    <main class="relative z-10">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>
