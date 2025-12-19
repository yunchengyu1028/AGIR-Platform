import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

// 路由组件
import Home from '@/views/Home.vue'
import Login from '@/views/auth/Login.vue'
import DetectionIndex from '@/views/Detection/Index.vue'
import ProductList from '@/views/shop/ProductList.vue'
import ExpertList from '@/views/expert/List.vue'
import PlantingPlan from '@/views/PlantingPlan.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: '首页' }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: '登录' }
  },
  {
    path: '/detection',
    name: 'Detection',
    component: DetectionIndex,
    meta: { title: '病虫害识别', requiresAuth: true }
  },
  {
    path: '/shop',
    name: 'Shop',
    component: ProductList,
    meta: { title: '农资商城', requiresAuth: true }
  },
  {
    path: '/expert',
    name: 'Expert',
    component: ExpertList,
    meta: { title: '专家服务', requiresAuth: true }
  },
  {
    path: '/planting',
    name: 'Planting',
    component: PlantingPlan,
    meta: { title: '种植计划', requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 农业病虫害防治平台`
  }
  
  // 检查是否需要登录
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router