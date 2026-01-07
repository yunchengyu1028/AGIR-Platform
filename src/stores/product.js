import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { productApi } from '@/api/product'

export const useProductStore = defineStore('product', () => {
  const products = ref([])
  const productDetail = ref(null)
  const orders = ref([])
  const orderDetail = ref(null)
  const cart = ref([])
  const pickupPoints = ref([])
  const loading = ref(false)
  const error = ref(null)

  // 获取商品列表
  const fetchProductList = async (params = {}) => {
    loading.value = true
    error.value = null

    try {
      const res = await productApi.getProductList(params)

      if (res.data && res.data.list) {
        products.value = res.data.list || []
      } else if (Array.isArray(res.data || res)) {
        products.value = res.data || res || []
      } else {
        products.value = []
      }

      return products.value
    } catch (err) {
      error.value = err?.response?.data?.message || '获取商品列表失败'
      return []
    } finally {
      loading.value = false
    }
  }

  // 获取商品详情
  const fetchProductDetail = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.getProductDetail(id)
      productDetail.value = res.data || res || null
      return productDetail.value
    } catch (err) {
      error.value = err?.response?.data?.message || '获取商品详情失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 获取商品分类
  const fetchCategories = async () => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.getCategories()
      return Array.isArray(res.data || res) ? (res.data || res) : []
    } catch (err) {
      error.value = err?.response?.data?.message || '获取商品分类失败'
      return []
    } finally {
      loading.value = false
    }
  }

  // 获取提货点列表
  const fetchPickupPoints = async (params = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.getPickupPoints(params)
      pickupPoints.value = Array.isArray(res.data || res) ? (res.data || res) : []
      return pickupPoints.value
    } catch (err) {
      error.value = err?.response?.data?.message || '获取提货点列表失败'
      return []
    } finally {
      loading.value = false
    }
  }

  // 获取订单列表
  const fetchOrderList = async (params = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.getOrderList(params)
      orders.value = Array.isArray(res.data || res) ? (res.data || res) : []
      return orders.value
    } catch (err) {
      error.value = err?.response?.data?.message || '获取订单列表失败'
      return []
    } finally {
      loading.value = false
    }
  }

  // 获取订单详情
  const fetchOrderDetail = async (orderNo) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.getOrderDetail(orderNo)
      orderDetail.value = res.data || res || null
      return orderDetail.value
    } catch (err) {
      error.value = err?.response?.data?.message || '获取订单详情失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 创建订单
  const createOrder = async (orderData) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.createOrder(orderData)
      return res.data || res
    } catch (err) {
      error.value = err?.response?.data?.message || '创建订单失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 取消订单
  const cancelOrder = async (orderNo) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.cancelOrder(orderNo)
      // 更新本地订单状态
      if (Array.isArray(orders.value)) {
        const order = orders.value.find(o => o.orderNo === orderNo)
        if (order) {
          order.status = 'CANCELLED'
        }
      }
      return res.data || res
    } catch (err) {
      error.value = err?.response?.data?.message || '取消订单失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 确认提货
  const confirmPickup = async (orderNo) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.confirmPickup(orderNo)
      // 更新本地订单状态
      if (Array.isArray(orders.value)) {
        const order = orders.value.find(o => o.orderNo === orderNo)
        if (order) {
          order.status = 'COMPLETED'
        }
      }
      return res.data || res
    } catch (err) {
      error.value = err?.response?.data?.message || '确认提货失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 购物车相关功能

  // 确保cart始终是数组
  const ensureCartIsArray = () => {
    if (!Array.isArray(cart.value)) {
      cart.value = []
    }
  }

  // 添加到购物车
  const addToCart = async (product, quantity = 1) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.addToCart({
        productId: product.id,
        quantity
      })
      
      // 更新本地购物车
      ensureCartIsArray()
      const existingItem = cart.value.find(item => item.id === product.id)
      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 0) + (quantity || 0)
      } else {
        cart.value.push({
          ...product,
          quantity: quantity || 0
        })
      }
      
      return res.data || res
    } catch (err) {
      error.value = err?.response?.data?.message || '添加到购物车失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 获取购物车列表
  const fetchCartList = async () => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.getCartList()
      cart.value = Array.isArray(res.data || res) ? (res.data || res) : []
      return cart.value
    } catch (err) {
      error.value = err?.response?.data?.message || '获取购物车列表失败'
      cart.value = []
      return []
    } finally {
      loading.value = false
    }
  }

  // 更新购物车商品数量
  const updateCartQuantity = async (productId, quantity) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.updateCartItem({
        productId,
        quantity
      })
      
      // 更新本地购物车
      ensureCartIsArray()
      const item = cart.value.find(item => item.id === productId)
      if (item) {
        if ((quantity || 0) <= 0) {
          await removeFromCart(productId)
        } else {
          item.quantity = quantity || 0
        }
      }
      
      return res.data || res
    } catch (err) {
      error.value = err?.response?.data?.message || '更新购物车数量失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 从购物车移除
  const removeFromCart = async (productId) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.removeCartItem(productId)
      
      // 更新本地购物车
      ensureCartIsArray()
      const index = cart.value.findIndex(item => item.id === productId)
      if (index > -1) {
        cart.value.splice(index, 1)
      }
      
      return res.data || res
    } catch (err) {
      error.value = err?.response?.data?.message || '从购物车移除失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 清空购物车
  const clearCart = async () => {
    loading.value = true
    error.value = null
    
    try {
      const res = await productApi.clearCart()
      cart.value = []
      return res.data || res
    } catch (err) {
      error.value = err?.response?.data?.message || '清空购物车失败'
      cart.value = []
      return false
    } finally {
      loading.value = false
    }
  }

  // 计算购物车总价
  const cartTotal = computed(() => {
    if (!Array.isArray(cart.value)) return 0
    return cart.value.reduce((total, item) => total + (Number(item.price) * Number(item.quantity)), 0)
  })

  // 计算购物车商品总数
  const cartItemCount = computed(() => {
    if (!Array.isArray(cart.value)) return 0
    return cart.value.reduce((count, item) => count + Number(item.quantity), 0)
  })

  return {
    products,
    productDetail,
    orders,
    orderDetail,
    cart,
    pickupPoints,
    loading,
    error,
    cartTotal,
    cartItemCount,
    fetchProductList,
    fetchProductDetail,
    fetchCategories,
    fetchPickupPoints,
    fetchOrderList,
    fetchOrderDetail,
    createOrder,
    cancelOrder,
    confirmPickup,
    addToCart,
    fetchCartList,
    updateCartQuantity,
    removeFromCart,
    clearCart
  }
})