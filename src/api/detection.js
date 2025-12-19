import api from './index'

export const detectionApi = {
  // 上传图片识别
  uploadImage: (data) =>
    api.post('/detection/upload', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  // 获取识别历史
  getHistory: (params) =>
    api.get('/detection/history', { params }),

  // 获取识别详情
  getDetail: (id) => api.get(`/detection/${id}`),

  // 提交反馈
  submitFeedback: (data) =>
    api.post('/detection/feedback', data),
}