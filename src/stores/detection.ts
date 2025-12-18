import { defineStore } from 'pinia'
import { detectionApi, type DetectionResult } from '@/api/detection'
import { ref } from 'vue'

export const useDetectionStore = defineStore('detection', () => {
  const currentResult = ref<DetectionResult | null>(null)
  const detectionHistory = ref<DetectionResult[]>([])
  const loading = ref(false)

  const uploadImage = async (file: File, location?: string) => {
    loading.value = true
    try {
      const formData = new FormData()
      formData.append('image', file)
      if (location) formData.append('location', location)

      const result = await detectionApi.uploadImage(formData)
      currentResult.value = result
      return result
    } finally {
      loading.value = false
    }
  }

  const loadHistory = async (page = 1, size = 10) => {
    const result = await detectionApi.getHistory({ page, size })
    detectionHistory.value = result.records
    return result
  }

  return {
    currentResult,
    detectionHistory,
    loading,
    uploadImage,
    loadHistory,
  }
})
