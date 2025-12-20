import api from './index'

export const authApi = {
  // 注册
  register: (data) => api.post('/auth/register', data),

  // 登录
  login: (data) => api.post('/auth/login', data),

  // 登出
  logout: () => api.post('/auth/logout'),

  // 刷新token
  refresh: (refreshToken) => api.post('/auth/refresh', null, { params: { refreshToken } }),

  // 提交认证
  certify: (userId, authMaterials) => api.post('/auth/certify', null, { params: { userId, authMaterials } }),

  // 获取用户信息
  getProfile: (userId) => api.get('/user/profile', { params: { userId } }),

  // 更新用户信息
  updateProfile: (userId, data) => api.put('/user/profile', data, { params: { userId } }),

  // 专家申请
  applyExpert: (userId, authMaterials) => api.post('/user/expert/apply', null, { params: { userId, authMaterials } }),

  // 更新专家信息
  updateExpert: (userId, data) => api.put('/user/expert/update', data, { params: { userId } }),
}
