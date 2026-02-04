import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../pages/Home.vue')
  },
  {
    path: '/market',
    name: 'Market',
    component: () => import('../pages/Market.vue')
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../pages/Profile.vue')
  },
  {
    path: '/sell',
    name: 'Sell',
    component: () => import('../pages/SellSkin.vue')
  },
  {
    path: '/faq',
    name: 'FAQ',
    component: () => import('../pages/FAQ.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router