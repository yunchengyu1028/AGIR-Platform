import api from './index'

export const authApi = {
  // 注册
  register: (data) => api.post('/auth/register', data),

  // 登录
  login: (data) => api.post('/auth/login', data),

  // 登出
  logout: () => api.post('/auth/logout'),

  // 刷新token
  refresh: (data) => api.post('/auth/refresh', data),

  // 提交认证
  certify: (data) => api.post('/auth/certify', data),

  // 获取用户信息
  getProfile: () => api.get('/user/profile'),

  // 更新用户信息
  updateProfile: (data) => api.put('/user/profile', data),

  // 专家申请
  applyExpert: (data) => api.post('/expert/apply', data),

  // 更新专家信息
  updateExpert: (data) => api.put('/expert/update', data),
}
