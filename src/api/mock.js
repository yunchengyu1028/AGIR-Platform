// 模拟数据配置
import Mock from 'mockjs'

// 模拟响应时间
Mock.setup({
  timeout: '200-600'
})

// 模拟用户登录
Mock.mock(/\/api\/auth\/login/, 'post', (options) => {
  const { username, password } = JSON.parse(options.body)
  
  // 模拟登录逻辑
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
})

// 模拟用户注册
Mock.mock(/\/api\/auth\/register/, 'post', (options) => {
  const { username, phone, password } = JSON.parse(options.body)
  
  return {
    code: 200,
    message: '注册成功',
    data: {
      id: Mock.mock('@integer(100, 999)',
      username,
      phone
)},
  }
})

// 模拟获取商品列表
Mock.mock(/\/api\/products/, 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: Mock.mock({
      'list|12': [
        {
          'id|+1': 1,
          'name': '@ctitle(5, 10)',
          'category': '@pick([\"PESTICIDE\", \"FERTILIZER\", \"TOOL\", \"SEED\"])',
          'price|10-100.2': 1,
          'originalPrice|20-120.2': 1,
          'image': 'https://via.placeholder.com/200x200',
          'description': '@cparagraph(2, 4)',
          'specification': '@ctitle(10, 20)',
          'manufacturer': '@company',
          'stock|0-100': 1,
          'sales|100-1000': 1,
          'rating|3-5.1': 1,
          'tags|1-3': ['@pick([\"热销\", \"推荐\", \"新品\", \"生物农药\", \"环保\", \"进口\", \"广谱\", \"杀虫剂\"])']
        }
      ]
    }).list
  }
})

// 模拟获取商品详情
Mock.mock(/\/api\/products\/\d+/, 'get', (options) => {
  const id = options.url.match(/\d+/)[0]
  
  return {
    code: 200,
    message: 'success',
    data: {
      id: parseInt(id),
      name: Mock.mock('@ctitle(5, 10)'),
      category: Mock.mock('@pick([\"PESTICIDE\", \"FERTILIZER\", \"TOOL\", \"SEED\"])'),
      price: Mock.mock('@float(10, 100, 2, 2)'),
      originalPrice: Mock.mock('@float(20, 120, 2, 2)'),
      image: 'https://via.placeholder.com/400x400',
      description: Mock.mock('@cparagraph(3, 5)'),
      specification: Mock.mock('@ctitle(10, 20)'),
      manufacturer: Mock.mock('@company'),
      stock: Mock.mock('@integer(0, 100)'),
      sales: Mock.mock('@integer(100, 1000)'),
      rating: Mock.mock('@float(3, 5, 1, 1)'),
      tags: Mock.mock('@pick([\"热销\", \"推荐\", \"新品\", \"生物农药\", \"环保\", \"进口\", \"广谱\", \"杀虫剂\"])', 1, 3)
    }
  }
})

// 模拟获取购物车列表
Mock.mock(/\/api\/cart\/list/, 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: []
  }
})

// 模拟添加到购物车
Mock.mock(/\/api\/cart\/add/, 'post', (options) => {
  const { productId, quantity } = JSON.parse(options.body)
  
  return {
    code: 200,
    message: '添加成功',
    data: {
      productId,
      quantity
    }
  }
})

// 模拟获取专家列表
Mock.mock(/\/api\/expert\/list/, 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: Mock.mock({
      'list|8': [
        {
          'id|+1': 1,
          'name': '@cname',
          'title': '@ctitle(5, 10)',
          'avatar': 'https://via.placeholder.com/100',
          'specialty': '@ctitle(5, 10)',
          'experience|5-30': 1,
          'rating|4-5.1': 1,
          'consultFee|50-200': 1,
          'phone': '13800138000',
          'status': 'AVAILABLE',
          'address': '@county(true)',
          'introduction': '@cparagraph(2, 4)'
        }
      ]
    }).list
  }
})

// 模拟获取种植计划列表
Mock.mock(/\/api\/planting\/plans/, 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: []
  }
})

// 模拟病虫害识别
Mock.mock(/\/api\/detection\/upload/, 'post', () => {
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
})

// 模拟获取识别历史
Mock.mock(/\/api\/detection\/history/, 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: []
  }
})

// 模拟获取识别详情
Mock.mock(/\/api\/detection\/\d+/, 'get', (options) => {
  const id = options.url.match(/\d+/)[0]
  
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
})

// 导出Mock
if (import.meta.env.DEV) {
  // 只在开发环境启用mock
  window.Mock = Mock
}

export default Mock