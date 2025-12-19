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
      // 根据token是否存在决定重定向到/home还是/login
      const token = localStorage.getItem('token')
      return token ? '/home' : '/login'
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: '登录' }
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: { title: '首页', requiresAuth: true }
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
    path: '/shop/product/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    meta: { title: '商品详情', requiresAuth: true }
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart,
    meta: { title: '购物车', requiresAuth: true }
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
  },
  // 404路由
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home' // 未匹配的路由重定向到首页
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
  } else {
    next()
  }
})

export default router