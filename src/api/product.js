import api from './index'

export const productApi = {
  // 商品列表
  getProductList: (params) => api.get('/products', { params }),

  // 商品详情
  getProductDetail: (id) => api.get(`/products/${id}`),

  // 商品分类
  getCategories: () => api.get('/products/categories'),

  // 提货点列表
  getPickupPoints: () => api.get('/products/pickup-points'),

  // 添加商品
  addProduct: (data) => api.post('/products', data),

  // 更新商品
  updateProduct: (id, data) => api.put(`/products/${id}`, data),

  // 删除商品
  deleteProduct: (id) => api.delete(`/products/${id}`),

  // 更新商品状态
  updateProductStatus: (id, status) => api.put(`/products/${id}/status`, {}, { params: { status } }),

  // 订单列表
  getOrderList: (userId) => api.get('/orders', { params: { userId } }),

  // 所有订单列表（管理员）
  getAllOrders: (params) => api.get('/orders/all', { params }),

  // 订单详情
  getOrderDetail: (orderNo) => api.get(`/orders/${orderNo}`),

  // 创建订单
  createOrder: (data) => api.post('/orders', data),

  // 取消订单
  cancelOrder: (orderNo) => api.put(`/orders/${orderNo}/cancel`),

  // 确认提货
  confirmPickup: (orderNo) => api.post(`/orders/${orderNo}/pickup`),

  // 添加到购物车
  addToCart: (data) => api.post('/cart/add', data),

  // 购物车列表
  getCartList: () => api.get('/cart/list'),

  // 更新购物车商品数量
  updateCartItem: (data) => api.put('/cart/update', data),

  // 删除购物车商品
  removeCartItem: (id) => api.delete(`/cart/remove/${id}`),

  // 清空购物车
  clearCart: () => api.delete('/cart/clear'),
}
