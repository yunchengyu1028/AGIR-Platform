import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || '')
  const loading = ref(false)
  const error = ref(null)

  const isLoggedIn = computed(() => !!token.value)
  const isExpert = computed(() => user.value?.role === 'EXPERT')
  const isAdmin = computed(() => user.value?.role === 'ADMIN')

  // 登录
  const login = async (loginForm) => {
    loading.value = true
    error.value = null
    try {
      const res = await authApi.login(loginForm)
      // 从响应中提取数据，兼容不同的响应格式
      const responseData = res.data || res
      user.value = responseData.data?.user || responseData.user || null
      token.value = responseData.data?.token || responseData.token || ''
      localStorage.setItem('token', token.value)
      return true
    } catch (err) {
      error.value = err?.response?.data?.message || err?.data?.message || '登录失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 注册
  const register = async (registerForm) => {
    loading.value = true
    error.value = null
    try {
      const res = await authApi.register(registerForm)
      return (res.code === 200 || res.success === true)
    } catch (err) {
      error.value = err?.response?.data?.message || err?.data?.message || '注册失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 获取用户信息
  const getProfile = async () => {
    if (!token.value) return null
    
    loading.value = true
    error.value = null
    try {
      const res = await authApi.getProfile()
      user.value = res.data || res || null
      return user.value
    } catch (err) {
      error.value = err?.response?.data?.message || err?.data?.message || '获取用户信息失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 更新用户信息
  const updateProfile = async (profileData) => {
    loading.value = true
    error.value = null
    try {
      const res = await authApi.updateProfile(profileData)
      user.value = res.data || res || null
      return true
    } catch (err) {
      error.value = err?.response?.data?.message || err?.data?.message || '更新用户信息失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 登出
  const logout = async () => {
    try {
      await authApi.logout()
    } catch (err) {
      console.error('登出失败:', err)
    } finally {
      user.value = null
      token.value = ''
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
  }

  return {
    user,
    token,
    loading,
    error,
    isLoggedIn,
    isExpert,
    isAdmin,
    login,
    register,
    getProfile,
    updateProfile,
    logout,
  }
})