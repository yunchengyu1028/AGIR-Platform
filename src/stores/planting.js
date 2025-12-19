import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { plantingApi } from '@/api/planting'

export const usePlantingStore = defineStore('planting', () => {
  const plantingPlans = ref([])
  const plantingPlanDetail = ref(null)
  const cropList = ref([])
  const todayReminders = ref([])
  const loading = ref(false)
  const error = ref(null)

  // 获取种植计划列表
  const fetchPlantingPlans = async (params = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await plantingApi.getPlantingPlans(params)
      plantingPlans.value = res
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '获取种植计划列表失败'
      return []
    } finally {
      loading.value = false
    }
  }

  // 获取种植计划详情
  const fetchPlantingPlanDetail = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await plantingApi.getPlantingPlanDetail(id)
      plantingPlanDetail.value = res
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '获取种植计划详情失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 创建种植计划
  const createPlantingPlan = async (planData) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await plantingApi.createPlantingPlan(planData)
      plantingPlans.value.unshift(res)
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '创建种植计划失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 更新种植计划
  const updatePlantingPlan = async (id, planData) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await plantingApi.updatePlantingPlan(id, planData)
      // 更新本地种植计划
      const index = plantingPlans.value.findIndex(p => p.id === id)
      if (index > -1) {
        plantingPlans.value[index] = res
      }
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '更新种植计划失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 删除种植计划
  const deletePlantingPlan = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await plantingApi.deletePlantingPlan(id)
      // 更新本地种植计划列表
      const index = plantingPlans.value.findIndex(p => p.id === id)
      if (index > -1) {
        plantingPlans.value.splice(index, 1)
      }
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '删除种植计划失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 获取今日提醒
  const fetchTodayReminders = async () => {
    loading.value = true
    error.value = null
    
    try {
      const res = await plantingApi.getTodayReminders()
      todayReminders.value = res
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '获取今日提醒失败'
      return []
    } finally {
      loading.value = false
    }
  }

  // 获取作物列表
  const fetchCropList = async () => {
    loading.value = true
    error.value = null
    
    try {
      const res = await plantingApi.getCropList()
      cropList.value = res
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '获取作物列表失败'
      return []
    } finally {
      loading.value = false
    }
  }

  // 获取推荐种植方案
  const fetchRecommendedPlan = async (cropId) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await plantingApi.getRecommendedPlan(cropId)
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '获取推荐种植方案失败'
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    plantingPlans,
    plantingPlanDetail,
    cropList,
    todayReminders,
    loading,
    error,
    fetchPlantingPlans,
    fetchPlantingPlanDetail,
    createPlantingPlan,
    updatePlantingPlan,
    deletePlantingPlan,
    fetchTodayReminders,
    fetchCropList,
    fetchRecommendedPlan
  }
})