import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { detectionApi } from '@/api/detection'

export const useDetectionStore = defineStore('detection', () => {
  const detectionHistory = ref([])
  const currentResult = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // 病虫害识别
  const uploadImage = async (imageFile) => {
    loading.value = true
    error.value = null
    
    try {
      const formData = new FormData()
      formData.append('image', imageFile)
      
      const res = await detectionApi.uploadImage(formData)
      
      const result = res.data || res
      currentResult.value = result
      
      // 确保history是数组
      if (!Array.isArray(detectionHistory.value)) {
        detectionHistory.value = []
      }
      
      detectionHistory.value.unshift(result)
      
      return result
    } catch (err) {
      error.value = err?.response?.data?.message || err?.data?.message || '识别失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 获取识别历史
  const fetchHistory = async (params = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await detectionApi.getHistory(params)
      detectionHistory.value = Array.isArray(res.data || res) ? (res.data || res) : []
      return detectionHistory.value
    } catch (err) {
      error.value = err?.response?.data?.message || err?.data?.message || '获取历史记录失败'
      detectionHistory.value = []
      return []
    } finally {
      loading.value = false
    }
  }

  // 获取识别详情
  const fetchDetail = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await detectionApi.getDetail(id)
      return res.data || res || null
    } catch (err) {
      error.value = err?.response?.data?.message || err?.data?.message || '获取识别详情失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 提交反馈
  const submitFeedback = async (data) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await detectionApi.submitFeedback(data)
      return res.data || res || null
    } catch (err) {
      error.value = err?.response?.data?.message || err?.data?.message || '提交反馈失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 清空历史记录
  const clearHistory = () => {
    detectionHistory.value = []
  }

  return {
    detectionHistory,
    currentResult,
    loading,
    error,
    uploadImage,
    fetchHistory,
    fetchDetail,
    submitFeedback,
    clearHistory
  }
})