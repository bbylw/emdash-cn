import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue'),
      meta: { title: 'EmDash — 基于 Astro 的现代 TypeScript CMS' },
    },
    {
      path: '/introduction',
      name: 'introduction',
      component: () => import('@/views/Introduction.vue'),
      meta: { title: '介绍 — EmDash' },
    },
    {
      path: '/getting-started',
      name: 'getting-started',
      component: () => import('@/views/GettingStarted.vue'),
      meta: { title: '快速开始 — EmDash' },
    },
    {
      path: '/docs/:slug(.*)*',
      name: 'docs',
      component: () => import('@/views/Docs.vue'),
      meta: { title: '文档 — EmDash' },
    },
    {
      path: '/concepts',
      name: 'concepts',
      component: () => import('@/views/Concepts.vue'),
      meta: { title: '核心概念 — EmDash' },
    },
    {
      path: '/plugins',
      name: 'plugins',
      component: () => import('@/views/Plugins.vue'),
      meta: { title: '插件系统 — EmDash' },
    },
    {
      path: '/deployment',
      name: 'deployment',
      component: () => import('@/views/Deployment.vue'),
      meta: { title: '部署指南 — EmDash' },
    },
    {
      path: '/reference',
      name: 'reference',
      component: () => import('@/views/Reference.vue'),
      meta: { title: 'API 参考 — EmDash' },
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

router.afterEach((to) => {
  if (to.meta.title) {
    document.title = to.meta.title as string
  }
})

export default router
