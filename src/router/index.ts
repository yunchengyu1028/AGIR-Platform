import { createRouter, createWebHistory } from 'vue-router'
// 导入布局组件 (你需要确保你有这些组件，或者使用 AppLayout)
import Home from '@/views/Home.vue'
import Login from '@/views/auth/Login.vue'
import DetectionIndex from '@/views/Detection/Index.vue'
import ProductList from '@/views/shop/ProductList.vue'
import ExpertList from '@/views/expert/List.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: Login,
      meta: { requiresAuth: false },
    },
    {
      path: '/',
      name: 'Home',
      component: Home,
      meta: { requiresAuth: true },
    },
    {
      path: '/detection',
      name: 'Detection',
      component: DetectionIndex,
      meta: { requiresAuth: true },
    },
    {
      path: '/shop',
      name: 'Shop',
      component: ProductList,
      meta: { requiresAuth: true },
    },
    {
      path: '/experts',
      name: 'Experts',
      component: ExpertList,
      meta: { requiresAuth: true },
    },
  ],
})

// 简单的路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
