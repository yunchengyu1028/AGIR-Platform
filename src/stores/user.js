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
      // 后端返回的是标准Result格式，直接使用res.data
      user.value = {
        id: res.data.userId,
        username: loginForm.username,
        role: res.data.role
      }
      token.value = res.data.token
      // 保存角色和token到localStorage，用于路由守卫
      localStorage.setItem('token', token.value)
      localStorage.setItem('role', res.data.role)
      return true
    } catch (err) {
      error.value = err.message || '登录失败'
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
      return true
    } catch (err) {
      error.value = err.message || '注册失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 获取用户信息
  const getProfile = async () => {
    if (!token.value || !user.value?.id) return null
    
    loading.value = true
    error.value = null
    try {
      const res = await authApi.getProfile(user.value.id)
      user.value = res.data
      return user.value
    } catch (err) {
      error.value = err.message || '获取用户信息失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 更新用户信息
  const updateProfile = async (profileData) => {
    if (!user.value?.id) return false
    
    loading.value = true
    error.value = null
    try {
      const res = await authApi.updateProfile(user.value.id, profileData)
      user.value = res.data
      return true
    } catch (err) {
      error.value = err.message || '更新用户信息失败'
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
      // 清除localStorage中的token和role信息
      localStorage.removeItem('token')
      localStorage.removeItem('role')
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