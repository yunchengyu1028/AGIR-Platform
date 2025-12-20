import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

// 路由组件
import Home from '@/views/Home.vue'
import Login from '@/views/auth/Login.vue'
import DetectionIndex from '@/views/Detection/Index.vue'
import ProductList from '@/views/shop/ProductList.vue'
import ProductDetail from '@/views/shop/ProductDetail.vue'
import Cart from '@/views/shop/Cart.vue'
import ExpertList from '@/views/expert/List.vue'
import PlantingPlan from '@/views/PlantingPlan.vue'

const routes = [
  {
    path: '/',
    redirect: (to) => {
      // 根据token和角色决定重定向到哪个首页
      const token = localStorage.getItem('token')
      if (!token) {
        return '/login'
      }
      // 从localStorage获取角色信息，如果没有则默认重定向到农户首页
      const role = localStorage.getItem('role') || 'FARMER'
      switch (role) {
        case 'ADMIN':
          return '/admin/dashboard'
        case 'EXPERT':
          return '/expert/dashboard'
        case 'FARMER':
        default:
          return '/home'
      }
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: '登录' }
  },
  // 农户路由
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: { title: '首页', requiresAuth: true, roles: ['FARMER'] }
  },
  {
    path: '/detection',
    name: 'Detection',
    component: DetectionIndex,
    meta: { title: '病虫害识别', requiresAuth: true, roles: ['FARMER'] }
  },
  {
    path: '/shop',
    name: 'Shop',
    component: ProductList,
    meta: { title: '农资商城', requiresAuth: true, roles: ['FARMER'] }
  },
  {
    path: '/shop/product/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    meta: { title: '商品详情', requiresAuth: true, roles: ['FARMER'] }
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart,
    meta: { title: '购物车', requiresAuth: true, roles: ['FARMER'] }
  },
  {
    path: '/expert',
    name: 'Expert',
    component: ExpertList,
    meta: { title: '专家服务', requiresAuth: true, roles: ['FARMER'] }
  },
  {
    path: '/planting',
    name: 'Planting',
    component: PlantingPlan,
    meta: { title: '种植计划', requiresAuth: true, roles: ['FARMER'] }
  },
  // 管理员路由
  {
    path: '/admin/dashboard',
    name: 'AdminDashboard',
    component: () => import('@/views/admin/Dashboard.vue'),
    meta: { title: '管理员首页', requiresAuth: true, roles: ['ADMIN'] }
  },
  {
    path: '/admin/users',
    name: 'AdminUserManagement',
    component: () => import('@/views/admin/UserManagement.vue'),
    meta: { title: '用户管理', requiresAuth: true, roles: ['ADMIN'] }
  },
  {
    path: '/admin/products',
    name: 'AdminProductManagement',
    component: () => import('@/views/admin/ProductManagement.vue'),
    meta: { title: '商品管理', requiresAuth: true, roles: ['ADMIN'] }
  },
  {
    path: '/admin/detections',
    name: 'AdminDetectionManagement',
    component: () => import('@/views/admin/DetectionManagement.vue'),
    meta: { title: '检测管理', requiresAuth: true, roles: ['ADMIN'] }
  },
  // 专家路由
  {
    path: '/expert/dashboard',
    name: 'ExpertDashboard',
    component: () => import('@/views/expert/Dashboard.vue'),
    meta: { title: '专家首页', requiresAuth: true, roles: ['EXPERT'] }
  },
  {
    path: '/expert/consultations',
    name: 'ExpertConsultations',
    component: () => import('@/views/expert/Consultations.vue'),
    meta: { title: '咨询管理', requiresAuth: true, roles: ['EXPERT'] }
  },
  // 404路由
  {
    path: '/:pathMatch(.*)*',
    redirect: (to) => {
      // 根据角色重定向到对应首页
      const role = localStorage.getItem('role') || 'FARMER'
      switch (role) {
        case 'ADMIN':
          return '/admin/dashboard'
        case 'EXPERT':
          return '/expert/dashboard'
        case 'FARMER':
        default:
          return '/home'
      }
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 农业病虫害防治平台`
  }
  
  // 检查是否需要登录
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next('/login')
    return
  }
  
  // 检查角色权限
  if (to.meta.roles && token) {
    const role = localStorage.getItem('role') || 'FARMER'
    // 如果路由指定了角色且当前角色不在允许列表中
    if (!to.meta.roles.includes(role)) {
      // 根据角色重定向到对应首页
      switch (role) {
        case 'ADMIN':
          next('/admin/dashboard')
          break
        case 'EXPERT':
          next('/expert/dashboard')
          break
        case 'FARMER':
        default:
          next('/home')
          break
      }
      return
    }
  }
  
  next()
})

export default router