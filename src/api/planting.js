import api from './index'

export const plantingApi = {
  // 种植计划列表
  getPlantingPlans: (params) => api.get('/planting/plans', { params }),

  // 种植计划详情
  getPlantingPlanDetail: (id) => api.get(`/planting/plans/${id}`),

  // 创建种植计划
  createPlantingPlan: (data) => api.post('/planting/plans', data),

  // 更新种植计划
  updatePlantingPlan: (id, data) => api.put(`/planting/plans/${id}`, data),

  // 删除种植计划
  deletePlantingPlan: (id) => api.delete(`/planting/plans/${id}`),

  // 获取今日提醒
  getTodayReminders: () => api.get('/planting/reminders'),

  // 获取作物列表
  getCropList: () => api.get('/planting/crops'),

  // 获取推荐种植方案
  getRecommendedPlan: (cropId) => api.get(`/planting/recommend/${cropId}`),
}
