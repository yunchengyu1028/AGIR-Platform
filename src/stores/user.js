import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || '')

  const isLoggedIn = computed(() => !!token.value)

  // 模拟登录
  const login = async (loginForm) => {
    // 模拟 API 请求延迟
    await new Promise((resolve) => setTimeout(resolve, 800))

    // 模拟返回数据
    const mockUser = {
      id: 1,
      username: loginForm.username,
      nickname: '致富带头人',
      role: 'FARMER',
      avatar: 'https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg',
      token: 'mock-jwt-token-123456',
    }

    user.value = mockUser
    token.value = mockUser.token
    localStorage.setItem('token', mockUser.token)
    return true
  }

  const logout = () => {
    user.value = null
    token.value = ''
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  return {
    user,
    token,
    isLoggedIn,
    login,
    logout,
  }
})