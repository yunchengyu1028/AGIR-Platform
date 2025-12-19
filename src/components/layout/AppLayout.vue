<template>
  <n-layout has-sider>
    <!-- 侧边栏 -->
    <n-layout-sider
      v-if="userStore.isLoggedIn"
      bordered
      collapse-mode="width"
      :collapsed-width="64"
      :width="240"
      :collapsed="collapsed"
      show-trigger
      @collapse="collapsed = true"
      @expand="collapsed = false"
    >
      <div class="logo">
        <n-icon size="32" color="#18a058">
          <LeafIcon />
        </n-icon>
        <span v-if="!collapsed" class="logo-text">农业防治平台</span>
      </div>
      
      <n-menu
        :collapsed="collapsed"
        :collapsed-width="64"
        :collapsed-icon-size="22"
        :options="menuOptions"
        :value="activeKey"
        @update:value="handleMenuSelect"
      />
    </n-layout-sider>

    <!-- 主内容区 -->
    <n-layout>
      <!-- 顶部导航 -->
      <n-layout-header v-if="userStore.isLoggedIn" bordered class="header">
        <div class="header-content">
          <div class="header-left">
            <h2>{{ currentPageTitle }}</h2>
          </div>
          <div class="header-right">
            <n-space>
              <n-badge :value="cartItemCount" :max="99" show-zero>
                <n-button quaternary circle @click="$router.push('/cart')">
                  <template #icon>
                    <n-icon><CartIcon /></n-icon>
                  </template>
                </n-button>
              </n-badge>
              
              <n-dropdown :options="userMenuOptions" @select="handleUserMenuSelect">
                <n-button quaternary circle>
                  <template #icon>
                    <n-icon><PersonIcon /></n-icon>
                  </template>
                </n-button>
              </n-dropdown>
            </n-space>
          </div>
        </div>
      </n-layout-header>

      <!-- 页面内容 -->
      <n-layout-content class="content">
        <router-view />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup>
import { ref, computed, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useProductStore } from '@/stores/product'
import { NIcon, useMessage } from 'naive-ui'
import {
  HomeOutline as HomeIcon,
  LeafOutline as LeafIcon,
  BugOutline as BugIcon,
  CartOutline as CartIcon,
  PeopleOutline as PeopleIcon,
  PersonOutline as PersonIcon,
  CalendarOutline as CalendarIcon,
  LogOutOutline as LogoutIcon,
  SettingsOutline as SettingsIcon
} from '@vicons/ionicons5'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const productStore = useProductStore()
const message = useMessage()

const collapsed = ref(false)

// 渲染图标的辅助函数
const renderIcon = (icon) => {
  return () => h(NIcon, null, { default: () => h(icon) })
}

// 菜单选项
const menuOptions = [
  {
    label: '首页',
    key: '/home',
    icon: renderIcon(HomeIcon)
  },
  {
    label: '病虫害识别',
    key: '/detection',
    icon: renderIcon(BugIcon)
  },
  {
    label: '农资商城',
    key: '/shop',
    icon: renderIcon(CartIcon)
  },
  {
    label: '专家服务',
    key: '/expert',
    icon: renderIcon(PeopleIcon)
  },
  {
    label: '种植计划',
    key: '/planting',
    icon: renderIcon(CalendarIcon)
  }
]

// 用户菜单选项
const userMenuOptions = [
  {
    label: '个人设置',
    key: 'profile',
    icon: renderIcon(SettingsIcon)
  },
  {
    label: '退出登录',
    key: 'logout',
    icon: renderIcon(LogoutIcon)
  }
]

// 当前激活的菜单项
const activeKey = computed(() => route.path)

// 当前页面标题
const currentPageTitle = computed(() => {
  const titleMap = {
    '/': '首页',
    '/detection': '病虫害识别',
    '/shop': '农资商城',
    '/expert': '专家服务',
    '/planting': '种植计划'
  }
  return titleMap[route.path] || '农业防治平台'
})

// 购物车商品数量 - 确保即使productStore未加载也能正常显示
const cartItemCount = computed(() => {
  try {
    return productStore.cartItemCount || 0
  } catch (e) {
    return 0
  }
})

// 处理菜单选择
const handleMenuSelect = (key) => {
  router.push(key)
}

// 处理用户菜单选择
const handleUserMenuSelect = (key) => {
  if (key === 'logout') {
    userStore.logout()
  } else if (key === 'profile') {
    // 暂时禁用个人设置，因为还没有创建对应的页面
    // router.push('/profile')
    message.info('个人设置功能正在开发中')
  }
}
</script>

<style scoped>
.logo {
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.logo-text {
  margin-left: 12px;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.header {
  height: 64px;
  display: flex;
  align-items: center;
  padding: 0 24px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.header-left h2 {
  margin: 0;
  color: #333;
  font-size: 18px;
  font-weight: 500;
}

.content {
  padding: 24px;
  min-height: calc(100vh - 64px);
}

/* 未登录时的全屏布局 */
.n-layout:not(.has-sider) .content {
  padding: 0;
  min-height: 100vh;
}
</style>