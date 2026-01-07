import api from './index'

export const expertApi = {
  // 专家列表
  getExpertList: () => api.get('/expert/list'),

  // 专家详情
  getExpertDetail: (id) => api.get(`/expert/${id}`),

  // 创建专家预约
  createAppointment: (data) => api.post('/appointments', data),

  // 预约列表
  getAppointmentList: (userId, role, params) => api.get('/appointments/page', { params: { userId, role, ...params } }),

  // 预约详情
  getAppointmentDetail: (id) => api.get(`/appointments/${id}`),

  // 专家确认预约
  confirmAppointment: (id) => api.put(`/appointments/${id}/confirm`),

  // 完成服务
  completeAppointment: (id) => api.put(`/appointments/${id}/complete`),

  // 取消预约
  cancelAppointment: (id) => api.delete(`/appointments/${id}`),

  // 专家评价
  submitExpertReview: (data) => api.post('/reviews/expert', data),

  // 专家评价列表
  getExpertReviews: (expertId, params) => api.get(`/expert/${expertId}/reviews`, { params }),
}
