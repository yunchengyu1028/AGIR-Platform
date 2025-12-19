import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDetectionStore = defineStore('detection', () => {
  const detectionHistory = ref([])
  const currentResult = ref(null)
  const loading = ref(false)

  // 模拟病虫害识别
  const detectPest = async (imageFile) => {
    loading.value = true
    
    try {
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // 模拟识别结果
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
          imageUrl: URL.createObjectURL(imageFile)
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
          imageUrl: URL.createObjectURL(imageFile)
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
          imageUrl: URL.createObjectURL(imageFile)
        }
      ]
      
      // 随机选择一个结果
      const result = mockResults[Math.floor(Math.random() * mockResults.length)]
      
      currentResult.value = result
      detectionHistory.value.unshift(result)
      
      return result
    } finally {
      loading.value = false
    }
  }

  // 获取识别历史
  const getHistory = () => {
    return detectionHistory.value
  }

  // 清空历史记录
  const clearHistory = () => {
    detectionHistory.value = []
  }

  return {
    detectionHistory,
    currentResult,
    loading,
    detectPest,
    getHistory,
    clearHistory
  }
})