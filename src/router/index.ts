import { createWebHistory, createRouter } from 'vue-router'

import BlogPage from '@/pages/BlogPage.vue'

const routes = [{ path: '/', component: BlogPage }]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
