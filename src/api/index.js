import axios from 'axios'

// 模拟数据，用于开发环境（仅在后端不可用时作为备用）
const mockData = {
  // 模拟用户登录
  login: (username, password) => {
    if (username === 'admin' && password === '123456') {
      return {
        code: 200,
        message: '登录成功',
        data: {
          user: {
            id: 1,
            username: 'admin',
            nickname: '管理员',
            role: 'ADMIN',
            avatar: 'https://via.placeholder.com/100',
            phone: '13800138000'
          },
          token: 'mock-jwt-token-123456'
        }
      }
    } else if (username === 'farmer' && password === '123456') {
      return {
        code: 200,
        message: '登录成功',
        data: {
          user: {
            id: 2,
            username: 'farmer',
            nickname: '农户',
            role: 'FARMER',
            avatar: 'https://via.placeholder.com/100',
            phone: '13800138001'
          },
          token: 'mock-jwt-token-789012'
        }
      }
    } else {
      return {
        code: 401,
        message: '用户名或密码错误'
      }
    }
  },
  
  // 模拟用户注册
  register: (username, phone, password) => {
    return {
      code: 200,
      message: '注册成功',
      data: {
        id: Math.floor(Math.random() * 900) + 100,
        username,
        phone
      }
    }
  },
  
  // 模拟获取商品列表
  getProducts: () => {
    const products = []
    for (let i = 1; i <= 12; i++) {
      products.push({
        id: i,
        name: `商品${i}`,
        category: ['PESTICIDE', 'FERTILIZER', 'TOOL', 'SEED'][Math.floor(Math.random() * 4)],
        price: (Math.random() * 90 + 10).toFixed(2),
        originalPrice: (Math.random() * 100 + 20).toFixed(2),
        image: 'https://via.placeholder.com/200x200',
        description: `这是商品${i}的描述，详细介绍商品的功能和特点。`,
        specification: `规格${i}`,
        manufacturer: `厂商${i}`,
        stock: Math.floor(Math.random() * 100),
        sales: Math.floor(Math.random() * 900) + 100,
        rating: (Math.random() * 2 + 3).toFixed(1),
        tags: ['热销', '推荐', '新品', '生物农药', '环保', '进口', '广谱', '杀虫剂'].slice(0, Math.floor(Math.random() * 3) + 1),
        status: Math.random() > 0.2 ? 1 : 0, // 80%概率上架
        createTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
      })
    }
    return {
      code: 200,
      message: 'success',
      data: products
    }
  },
  
  // 模拟获取商品详情
  getProductDetail: (id) => {
    return {
      code: 200,
      message: 'success',
      data: {
        id: parseInt(id),
        name: `商品${id}`,
        category: ['PESTICIDE', 'FERTILIZER', 'TOOL', 'SEED'][Math.floor(Math.random() * 4)],
        price: (Math.random() * 90 + 10).toFixed(2),
        originalPrice: (Math.random() * 100 + 20).toFixed(2),
        image: 'https://via.placeholder.com/400x400',
        description: `这是商品${id}的详细描述，详细介绍商品的功能、特点、使用方法等。`,
        specification: `规格${id}`,
        manufacturer: `厂商${id}`,
        stock: Math.floor(Math.random() * 100),
        sales: Math.floor(Math.random() * 900) + 100,
        rating: (Math.random() * 2 + 3).toFixed(1),
        tags: ['热销', '推荐', '新品', '生物农药', '环保', '进口', '广谱', '杀虫剂'].slice(0, Math.floor(Math.random() * 3) + 1)
      }
    }
  },
  
  // 模拟获取购物车列表
  getCartList: () => {
    return {
      code: 200,
      message: 'success',
      data: []
    }
  },
  
  // 模拟添加到购物车
  addToCart: (productId, quantity) => {
    return {
      code: 200,
      message: '添加成功',
      data: {
        productId,
        quantity
      }
    }
  },
  
  // 模拟获取专家列表
  getExpertList: () => {
    const experts = []
    for (let i = 1; i <= 8; i++) {
      experts.push({
        id: i,
        name: `专家${i}`,
        title: `职称${i}`,
        avatar: 'https://via.placeholder.com/100',
        specialty: `专长${i}`,
        experience: Math.floor(Math.random() * 25) + 5,
        rating: (Math.random() * 1 + 4).toFixed(1),
        consultFee: Math.floor(Math.random() * 150) + 50,
        phone: '13800138000',
        status: 'AVAILABLE',
        address: `地址${i}`,
        introduction: `这是专家${i}的简介，介绍专家的专业背景和经验。`
      })
    }
    return {
      code: 200,
      message: 'success',
      data: experts
    }
  },
  
  // 模拟获取用户列表
  getUsers: (params) => {
    const { page = 1, pageSize = 10, keyword = '' } = params
    let users = []
    for (let i = 1; i <= 50; i++) {
      const role = ['ADMIN', 'EXPERT', 'FARMER'][Math.floor(Math.random() * 3)]
      users.push({
        id: i,
        username: `user${i}`,
        nickname: `用户${i}`,
        phone: `138001380${i.toString().padStart(2, '0')}`,
        role: role,
        status: Math.random() > 0.2 ? 1 : 0,
        authStatus: Math.random() > 0.3 ? 2 : Math.random() > 0.5 ? 1 : 0,
        createTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
      })
    }

    // 搜索过滤
    if (keyword) {
      users = users.filter(user =>
        user.username.includes(keyword) ||
        user.nickname.includes(keyword) ||
        user.phone.includes(keyword)
      )
    }

    // 分页
    const start = (page - 1) * pageSize
    const end = start + pageSize
    const paginatedUsers = users.slice(start, end)

    return {
      code: 200,
      message: 'success',
      data: paginatedUsers,
      total: users.length
    }
  },
  
  // 模拟更新用户
  updateUser: (id, data) => {
    return {
      code: 200,
      message: '更新成功',
      data: { id, ...data }
    }
  },
  
  // 模拟删除用户
  deleteUser: (id) => {
    return {
      code: 200,
      message: '删除成功',
      data: { id }
    }
  },
  
  // 模拟添加用户
  addUser: (data) => {
    return {
      code: 200,
      message: '添加成功',
      data: { id: Date.now(), ...data }
    }
  },
  
  // 模拟获取种植计划列表
  getPlantingPlans: () => {
    return {
      code: 200,
      message: 'success',
      data: []
    }
  },
  
  // 模拟病虫害识别
  uploadImage: () => {
    const mockResults = [
      {
        id: Date.now(),
        pestName: '稻瘟病',
        confidence: 0.92,
        cropType: '水稻',
        description: '稻瘟病是水稻重要病害之一，可引起大幅度减产，严重时减产40%～50%，甚至颗粒无收。',
        symptoms: '叶片上出现梭形病斑，中央灰白色，边缘褐色，严重时叶片枯死。',
        treatmentPlan: {
          steps: [
            '立即清除病株残体，减少病源',
            '使用25%三环唑可湿性粉剂1000倍液喷雾',
            '间隔7-10天再次喷药，连续2-3次',
            '加强田间管理，避免偏施氮肥'
          ],
          recommendedProducts: [
            { id: 1, name: '三环唑可湿性粉剂', price: 25.00, image: '/images/products/sanhuan.jpg' },
            { id: 2, name: '稻瘟灵悬浮剂', price: 32.00, image: '/images/products/daowen.jpg' }
          ]
        },
        detectTime: new Date().toISOString(),
        imageUrl: 'https://via.placeholder.com/800x600'
      },
      {
        id: Date.now() + 1,
        pestName: '纹枯病',
        confidence: 0.87,
        cropType: '水稻',
        description: '水稻纹枯病是水稻重要病害，主要危害叶鞘、叶片和茎秆。',
        symptoms: '叶鞘上出现云纹状病斑，边缘不明显，后期病斑中部呈灰白色。',
        treatmentPlan: {
          steps: [
            '发病初期及时用药防治',
            '使用井冈霉素可溶性粉剂喷雾',
            '注意田间通风透光',
            '合理密植，避免过密'
          ],
          recommendedProducts: [
            { id: 3, name: '井冈霉素可溶性粉剂', price: 18.00, image: '/images/products/jinggang.jpg' },
            { id: 4, name: '苯醚甲环唑悬浮剂', price: 45.00, image: '/images/products/benzhi.jpg' }
          ]
        },
        detectTime: new Date().toISOString(),
        imageUrl: 'https://via.placeholder.com/800x600'
      },
      {
        id: Date.now() + 2,
        pestName: '稻飞虱',
        confidence: 0.89,
        cropType: '水稻',
        description: '稻飞虱是水稻重要害虫，以成虫和若虫刺吸水稻汁液危害。',
        symptoms: '被害株叶片发黄，严重时整株枯死，田间出现"冒穿"现象。',
        treatmentPlan: {
          steps: [
            '及时监测虫情，达到防治指标立即用药',
            '使用吡虫啉可湿性粉剂喷雾',
            '重点喷施稻株中下部',
            '避免单一用药，注意轮换用药'
          ],
          recommendedProducts: [
            { id: 5, name: '吡虫啉可湿性粉剂', price: 22.00, image: '/images/products/bichong.jpg' },
            { id: 6, name: '噻嗪酮可湿性粉剂', price: 28.00, image: '/images/products/saitong.jpg' }
          ]
        },
        detectTime: new Date().toISOString(),
        imageUrl: 'https://via.placeholder.com/800x600'
      }
    ]
    
    // 随机选择一个结果
    const result = mockResults[Math.floor(Math.random() * mockResults.length)]
    
    return {
      code: 200,
      message: '识别成功',
      data: result
    }
  },
  
  // 模拟获取识别历史
  getDetectionHistory: () => {
    return {
      code: 200,
      message: 'success',
      data: []
    }
  },
  
  // 模拟获取识别详情
  getDetectionDetail: (id) => {
    return {
      code: 200,
      message: 'success',
      data: {
        id: parseInt(id),
        pestName: '稻瘟病',
        confidence: 0.92,
        cropType: '水稻',
        description: '稻瘟病是水稻重要病害之一，可引起大幅度减产，严重时减产40%～50%，甚至颗粒无收。',
        symptoms: '叶片上出现梭形病斑，中央灰白色，边缘褐色，严重时叶片枯死。',
        treatmentPlan: {
          steps: [
            '立即清除病株残体，减少病源',
            '使用25%三环唑可湿性粉剂1000倍液喷雾',
            '间隔7-10天再次喷药，连续2-3次',
            '加强田间管理，避免偏施氮肥'
          ],
          recommendedProducts: [
            { id: 1, name: '三环唑可湿性粉剂', price: 25.00, image: '/images/products/sanhuan.jpg' },
            { id: 2, name: '稻瘟灵悬浮剂', price: 32.00, image: '/images/products/daowen.jpg' }
          ]
        },
        detectTime: new Date().toISOString(),
        imageUrl: 'https://via.placeholder.com/800x600'
      }
    }
  }
}

// 是否使用模拟数据 - 设置为false，只使用真实后端
const USE_MOCK = false
console.log('API USE_MOCK setting:', USE_MOCK) // 调试日志

const api = axios.create({
  baseURL: '/api',
  timeout: 0, // 0表示不限制超时时间
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    // 返回response.data
    const result = response.data
    // 检查是否是标准的Result格式
    if (result && result.code !== undefined) {
      // 如果不是200，抛出错误，让catch处理
      if (result.code !== 200) {
        const error = new Error(result.message || '请求失败')
        error.response = { data: result, status: result.code }
        return Promise.reject(error)
      }
      // 如果是200，直接返回result
      return result
    }
    // 兼容其他格式
    return result
  },
  (error) => {
    console.error('API请求错误:', error)

    // 如果是网络错误或后端不可用
    if (error.code === 'ERR_NETWORK' || error.response?.status === 404 || error.response?.status === 502) {
      console.warn('后端服务不可用')
      // 返回特殊的错误标记
      const backendError = new Error('后端服务不可用')
      backendError.code = 'BACKEND_UNAVAILABLE'
      return Promise.reject(backendError)
    }

    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    } else if (error.response?.status === 500) {
      console.error('服务器内部错误')
    }
    // 格式化错误信息
    const errorMessage = error.response?.data?.message || error.message || '请求失败'
    const errorCode = error.response?.data?.code || error.response?.status || 500
    const formattedError = new Error(errorMessage)
    formattedError.code = errorCode
    formattedError.response = error.response
    return Promise.reject(formattedError)
  },
)

// 模拟请求处理
const mockRequest = (url, method, data, config = {}) => {
  // 模拟请求延迟
  return new Promise((resolve) => {
    setTimeout(() => {
      // 处理不同的请求
      let result
      if (url.includes('/auth/login') && method === 'post') {
        result = mockData.login(data.username, data.password)
      } else if (url.includes('/auth/register') && method === 'post') {
        result = mockData.register(data.username, data.phone, data.password)
      } else if (url.includes('/products') && method === 'get' && !url.includes('/products/')) {
        result = mockData.getProducts()
      } else if (url.match(/\/products\/\d+/) && method === 'get') {
        const id = url.match(/\d+/)[0]
        result = mockData.getProductDetail(id)
      } else if (url.match(/\/products\/\d+/) && method === 'delete') {
        const id = url.match(/\d+/)[0]
        result = { code: 200, message: '删除成功', data: { id } }
      } else if (url.match(/\/products\/\d+\/status/) && method === 'put') {
        result = { code: 200, message: '状态更新成功', data: {} }
      } else if (url.includes('/cart/list') && method === 'get') {
        result = mockData.getCartList()
      } else if (url.includes('/cart/add') && method === 'post') {
        result = mockData.addToCart(data.productId, data.quantity)
      } else if (url.includes('/expert/list') && method === 'get') {
        result = mockData.getExpertList()
      } else if (url.includes('/user/list') && method === 'get') {
          result = mockData.getUsers(config?.params || {})
      } else if (url.includes('/users') && method === 'get') {
          result = mockData.getUsers(config?.params || {})
      } else if (url.match(/\/users\/\d+/) && method === 'put') {
          const id = url.match(/\d+/)[0]
          result = mockData.updateUser(parseInt(id), data)
      } else if (url.match(/\/users\/\d+/) && method === 'delete') {
        const id = url.match(/\d+/)[0]
        result = mockData.deleteUser(parseInt(id))
      } else if (url.includes('/user') && method === 'post') {
        result = mockData.addUser(data)
      } else if (url.includes('/users') && method === 'post') {
        result = mockData.addUser(data)
      } else if (url.match(/\/user\/\d+\/status/) && method === 'put') {
        const id = url.match(/\/user\/(\d+)\/status/)[1]
        result = { code: 200, message: '状态更新成功', data: { id } }
      } else if (url.match(/\/user\/\d+$/) && method === 'put') {
        const id = url.match(/\/user\/(\d+)$/)[1]
        result = mockData.updateUser(parseInt(id), data)
      } else if (url.match(/\/user\/\d+$/) && method === 'delete') {
        const id = url.match(/\/user\/(\d+)$/)[1]
        result = mockData.deleteUser(parseInt(id))
      } else if (url.includes('/planting/plans') && method === 'get') {
        result = mockData.getPlantingPlans()
      } else if (url.includes('/detection/upload') && method === 'post') {
        result = mockData.uploadImage()
      } else if (url.includes('/detection/history') && method === 'get') {
        result = mockData.getDetectionHistory()
      } else if (url.match(/\/detection\/\d+/) && method === 'get') {
        const id = url.match(/\d+/)[0]
        result = mockData.getDetectionDetail(id)
      } else {
        // 默认返回成功
        result = {
          code: 200,
          message: 'success',
          data: {}
        }
      }
      
      // 模拟axios响应格式
      resolve({
        data: result,
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {}
      })
    }, 200 + Math.random() * 400) // 200-600ms 随机延迟
  })
}

// 只使用真实后端，不启用mock
export default api