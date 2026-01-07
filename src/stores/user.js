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

  // 从 localStorage 恢复用户信息
  const restoreUser = () => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        user.value = JSON.parse(savedUser)
        console.log('从 localStorage 恢复用户信息:', user.value)
      } catch (e) {
        console.error('恢复用户信息失败:', e)
      }
    }
  }

  // 保存用户信息到 localStorage
  const saveUser = () => {
    if (user.value) {
      localStorage.setItem('user', JSON.stringify(user.value))
      console.log('用户信息已保存到 localStorage:', user.value)
    }
  }

  // 登录
  const login = async (loginForm) => {
    loading.value = true
    error.value = null
    try {
      const res = await authApi.login(loginForm)
      console.log('登录接口返回数据:', res.data)

      // 后端返回的是标准Result格式，直接使用res.data
      user.value = {
        id: parseInt(res.data.userId),  // 转换为数字
        username: loginForm.username,
        role: res.data.role
      }
      console.log('设置用户信息:', user.value)

      token.value = res.data.token
      // 保存角色和token到localStorage，用于路由守卫
      localStorage.setItem('token', token.value)
      localStorage.setItem('role', res.data.role)

      // 保存用户信息到 localStorage
      saveUser()

      // 立即获取完整用户信息
      await getProfile()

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
    console.log('getProfile 被调用，token:', token.value, 'user:', user.value)

    if (!token.value) {
      console.log('token 不存在，返回 null')
      return null
    }

    loading.value = true
    error.value = null
    try {
      const userId = user.value?.id
      console.log('开始获取用户信息，userId:', userId)

      if (!userId) {
        console.log('userId 不存在，无法获取用户信息')
        return null
      }

      const res = await authApi.getProfile(userId)
      console.log('获取用户信息成功:', res.data)
      user.value = res.data

      // 保存用户信息到 localStorage
      saveUser()

      return user.value
    } catch (err) {
      console.error('获取用户信息失败:', err)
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

      // 保存用户信息到 localStorage
      saveUser()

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
      localStorage.removeItem('user')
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
    restoreUser,
    saveUser,
  }
})