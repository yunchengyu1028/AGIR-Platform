<template>
  <n-config-provider :theme="theme">
    <n-message-provider>
      <n-notification-provider>
        <n-dialog-provider>
          <n-loading-bar-provider>
            <div id="app">
              <AppLayout />
            </div>
            <n-global-style />
          </n-loading-bar-provider>
        </n-dialog-provider>
      </n-notification-provider>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import AppLayout from '@/components/layout/AppLayout.vue'

const theme = ref(null) // 可以设置为 darkTheme 来启用暗色主题
const userStore = useUserStore()

onMounted(() => {
  // 检查用户登录状态
  if (userStore.token) {
    // 从 localStorage 恢复用户信息
    userStore.restoreUser()

    // 自动获取用户信息
    userStore.getProfile()
  }
})
</script>

<style>
#app {
  min-height: 100vh;
}
</style>
