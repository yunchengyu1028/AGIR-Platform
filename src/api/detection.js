import api from './index'

export const detectionApi = {
  // 上传图片识别 - 对接后端 /ai/analyze 接口
  uploadImage: (image) => {
    const formData = new FormData();
    formData.append('file', image); // 后端接收参数名为 file
    return api.post('/ai/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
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