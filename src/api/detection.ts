import api from './index'

export interface DetectionRequest {
  image: File
  location?: string
  cropType?: string
}

export interface DetectionResult {
  id: number
  pestName: string
  confidence: number
  treatmentPlan: TreatmentPlan
  imageUrl: string
  detectTime: string
}

export interface TreatmentPlan {
  description: string
  steps: string[]
  recommendedProducts: number[]
  precautions: string[]
}

export const detectionApi = {
  // 上传图片识别
  uploadImage: (data: FormData) =>
    api.post<DetectionResult>('/detection/upload', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  // 获取识别历史
  getHistory: (params?: { page: number; size: number }) =>
    api.get<{ records: DetectionResult[]; total: number }>('/detection/history', { params }),

  // 获取识别详情
  getDetail: (id: number) => api.get<DetectionResult>(`/detection/${id}`),

  // 提交反馈
  submitFeedback: (data: { recordId: number; effectiveness: number; comment?: string }) =>
    api.post('/detection/feedback', data),
}
