import api from './index'

export const detectionApi = {
  // 上传图片识别
  uploadImage: (image, userId, location) => {
    const formData = new FormData();
    formData.append('image', image);
    return api.post('/detection/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      params: { userId, location }
    });
  },

  // 获取识别历史
  getHistory: (userId) =>
    api.get('/detection/history', { params: { userId } }),

  // 获取识别详情
  getDetail: (id) => api.get(`/detection/${id}`),

  // 提交反馈
  submitFeedback: (recordId, feedback) =>
    api.post('/detection/feedback', null, { params: { recordId, feedback } }),
}