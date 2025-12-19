import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductStore = defineStore('product', () => {
  const products = ref([])
  const loading = ref(false)
  const cart = ref([])

  // 模拟商品数据
  const mockProducts = [
    {
      id: 1,
      name: '三环唑可湿性粉剂',
      category: 'PESTICIDE',
      price: 25.00,
      originalPrice: 30.00,
      image: 'https://via.placeholder.com/200x200?text=三环唑',
      description: '防治水稻稻瘟病的特效药剂，持效期长，安全性高',
      specification: '25%可湿性粉剂 100g',
      manufacturer: '江苏农药厂',
      stock: 100,
      sales: 256,
      rating: 4.8,
      tags: ['热销', '推荐']
    },
    {
      id: 2,
      name: '稻瘟灵悬浮剂',
      category: 'PESTICIDE',
      price: 32.00,
      originalPrice: 38.00,
      image: 'https://via.placeholder.com/200x200?text=稻瘟灵',
      description: '新型稻瘟病防治药剂，见效快，残留低',
      specification: '40%悬浮剂 50ml',
      manufacturer: '山东生物科技',
      stock: 85,
      sales: 189,
      rating: 4.6,
      tags: ['新品']
    },
    {
      id: 3,
      name: '井冈霉素可溶性粉剂',
      category: 'PESTICIDE',
      price: 18.00,
      originalPrice: 22.00,
      image: 'https://via.placeholder.com/200x200?text=井冈霉素',
      description: '防治水稻纹枯病的生物农药，环保安全',
      specification: '5%可溶性粉剂 20g',
      manufacturer: '湖南生物制药',
      stock: 120,
      sales: 342,
      rating: 4.9,
      tags: ['生物农药', '环保']
    },
    {
      id: 4,
      name: '苯醚甲环唑悬浮剂',
      category: 'PESTICIDE',
      price: 45.00,
      originalPrice: 52.00,
      image: 'https://via.placeholder.com/200x200?text=苯醚甲环唑',
      description: '广谱杀菌剂，对多种真菌病害有效',
      specification: '10%悬浮剂 100ml',
      manufacturer: '德国拜耳',
      stock: 60,
      sales: 128,
      rating: 4.7,
      tags: ['进口', '广谱']
    },
    {
      id: 5,
      name: '吡虫啉可湿性粉剂',
      category: 'PESTICIDE',
      price: 22.00,
      originalPrice: 26.00,
      image: 'https://via.placeholder.com/200x200?text=吡虫啉',
      description: '防治稻飞虱、蚜虫等刺吸式害虫',
      specification: '10%可湿性粉剂 20g',
      manufacturer: '河北农化',
      stock: 95,
      sales: 278,
      rating: 4.5,
      tags: ['杀虫剂']
    },
    {
      id: 6,
      name: '噻嗪酮可湿性粉剂',
      category: 'PESTICIDE',
      price: 28.00,
      originalPrice: 33.00,
      image: 'https://via.placeholder.com/200x200?text=噻嗪酮',
      description: '昆虫生长调节剂，对稻飞虱特效',
      specification: '25%可湿性粉剂 40g',
      manufacturer: '浙江化工',
      stock: 75,
      sales: 156,
      rating: 4.4,
      tags: ['特效药']
    },
    {
      id: 7,
      name: '复合肥料',
      category: 'FERTILIZER',
      price: 85.00,
      originalPrice: 95.00,
      image: 'https://via.placeholder.com/200x200?text=复合肥',
      description: '氮磷钾均衡配比，适合水稻全生育期',
      specification: '15-15-15 40kg',
      manufacturer: '中化化肥',
      stock: 200,
      sales: 89,
      rating: 4.6,
      tags: ['基础肥料']
    },
    {
      id: 8,
      name: '有机肥料',
      category: 'FERTILIZER',
      price: 65.00,
      originalPrice: 75.00,
      image: 'https://via.placeholder.com/200x200?text=有机肥',
      description: '纯天然有机肥，改良土壤，增产增质',
      specification: '有机质≥45% 25kg',
      manufacturer: '绿色农业',
      stock: 150,
      sales: 67,
      rating: 4.8,
      tags: ['有机', '环保']
    }
  ]

  // 获取商品列表
  const getProducts = async (category = null) => {
    loading.value = true
    
    try {
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 500))
      
      let filteredProducts = mockProducts
      if (category) {
        filteredProducts = mockProducts.filter(p => p.category === category)
      }
      
      products.value = filteredProducts
      return filteredProducts
    } finally {
      loading.value = false
    }
  }

  // 获取商品详情
  const getProductById = (id) => {
    return mockProducts.find(p => p.id === parseInt(id))
  }

  // 添加到购物车
  const addToCart = (product, quantity = 1) => {
    const existingItem = cart.value.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.value.push({
        ...product,
        quantity
      })
    }
  }

  // 从购物车移除
  const removeFromCart = (productId) => {
    const index = cart.value.findIndex(item => item.id === productId)
    if (index > -1) {
      cart.value.splice(index, 1)
    }
  }

  // 更新购物车数量
  const updateCartQuantity = (productId, quantity) => {
    const item = cart.value.find(item => item.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId)
      } else {
        item.quantity = quantity
      }
    }
  }

  // 清空购物车
  const clearCart = () => {
    cart.value = []
  }

  // 计算购物车总价
  const cartTotal = computed(() => {
    return cart.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  })

  // 计算购物车商品总数
  const cartItemCount = computed(() => {
    return cart.value.reduce((count, item) => count + item.quantity, 0)
  })

  return {
    products,
    loading,
    cart,
    cartTotal,
    cartItemCount,
    getProducts,
    getProductById,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart
  }
})