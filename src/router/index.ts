import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页', requiresAuth: true },
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/Register.vue'),
    meta: { title: '注册' },
  },
  // 识别模块
  {
    path: '/detection',
    name: 'Detection',
    component: () => import('@/views/detection/Index.vue'),
    meta: { title: '病虫害识别', requiresAuth: true },
  },
  {
    path: '/detection/history',
    name: 'DetectionHistory',
    component: () => import('@/views/detection/History.vue'),
    meta: { title: '识别历史', requiresAuth: true },
  },
  // 商品模块
  {
    path: '/products',
    name: 'Products',
    component: () => import('@/views/product/List.vue'),
    meta: { title: '农资商城', requiresAuth: true },
  },
  {
    path: '/products/:id',
    name: 'ProductDetail',
    component: () => import('@/views/product/Detail.vue'),
    meta: { title: '商品详情', requiresAuth: true },
  },
  // 订单模块
  {
    path: '/orders',
    name: 'Orders',
    component: () => import('@/views/order/List.vue'),
    meta: { title: '我的订单', requiresAuth: true },
  },
  // 专家模块
  {
    path: '/experts',
    name: 'Experts',
    component: () => import('@/views/expert/List.vue'),
    meta: { title: '专家服务', requiresAuth: true },
  },
  {
    path: '/experts/appointment',
    name: 'ExpertAppointment',
    component: () => import('@/views/expert/Appointment.vue'),
    meta: { title: '预约专家', requiresAuth: true },
  },
  // 种植管理
  {
    path: '/planting',
    name: 'Planting',
    component: () => import('@/views/planting/Plan.vue'),
    meta: { title: '种植计划', requiresAuth: true },
  },
  // 个人中心
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/profile/Index.vue'),
    meta: { title: '个人中心', requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else {
    document.title = `${to.meta.title} - 农业病虫害防治平台`
    next()
  }
})

export default router
