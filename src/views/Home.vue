<template>
  <div class="home-container">
    <n-space vertical :size="24">
      <!-- 欢迎横幅 -->
      <n-card class="welcome-card" :bordered="false">
        <div class="welcome-banner">
          <div class="welcome-content">
            <h1 class="welcome-title">🌾 农业病虫害防治平台</h1>
            <p class="welcome-subtitle">智能识别病虫害，专业防治方案，助力农业增产增收</p>
            <n-space size="large" align="center">
              <n-button type="primary" size="large" @click="handleFeatureClick('/detection')" class="feature-button">
                <template #icon>
                  <n-icon><ScanIcon /></n-icon>
                </template>
                立即识别
              </n-button>
              <n-button size="large" @click="handleFeatureClick('/shop')" class="feature-button">
                <template #icon>
                  <n-icon><CartIcon /></n-icon>
                </template>
                进入商城
              </n-button>
            </n-space>
          </div>
          <div class="welcome-visual">
            <div class="visual-content">
              <div class="visual-item" v-for="(item, index) in visualItems" :key="index" :style="{ animationDelay: `${index * 0.1}s` }">
                {{ item }}
              </div>
            </div>
          </div>
        </div>
      </n-card>

      <!-- 平台优势 -->
      <n-card title="平台优势" :bordered="false" class="section-card">
        <n-grid :cols="3" :x-gap="24" :y-gap="24" responsive="screen">
          <n-gi v-for="(advantage, index) in advantages" :key="advantage.key" class="advantage-gi">
            <div class="advantage-item" :style="{ animationDelay: `${index * 0.1}s` }">
              <div class="advantage-icon" :style="{ backgroundColor: advantage.color + '20', color: advantage.color }">
                {{ advantage.icon }}
              </div>
              <h3>{{ advantage.title }}</h3>
              <p>{{ advantage.description }}</p>
            </div>
          </n-gi>
        </n-grid>
      </n-card>

      <!-- 功能卡片 -->
      <n-grid :cols="3" :x-gap="24" :y-gap="24" responsive="screen">
        <n-gi v-for="(feature, index) in features" :key="feature.key" class="feature-gi">
          <n-card 
            hoverable 
            class="feature-card"
            @click="handleFeatureClick(feature.path)"
            :bordered="false"
          >
            <template #header>
              <div class="feature-header">
                <div class="feature-icon" :style="{ backgroundColor: feature.color + '20', color: feature.color }">
                  {{ feature.icon }}
                </div>
                <h3>{{ feature.title }}</h3>
              </div>
            </template>
            <div class="feature-content">
              <p>{{ feature.description }}</p>
              <n-button type="primary" size="small" ghost @click.stop="handleFeatureClick(feature.path)">
                立即体验
              </n-button>
            </div>
          </n-card>
        </n-gi>
      </n-grid>

      <!-- 数据统计 -->
      <n-card title="平台数据" :bordered="false" class="section-card">
        <n-grid :cols="4" :x-gap="24" responsive="screen">
          <n-gi v-for="(stat, index) in stats" :key="stat.label" class="stat-gi">
            <div class="stat-item" :style="{ animationDelay: `${index * 0.1}s` }">
              <n-statistic 
                :value="stat.value" 
                :label="stat.label" 
                :value-style="{ fontSize: '28px', fontWeight: 'bold', color: '#18a058' }"
                :animation="{ duration: 1000 }"
              >
                <template #suffix>
                  <span class="stat-suffix">{{ stat.suffix }}</span>
                </template>
              </n-statistic>
            </div>
          </n-gi>
        </n-grid>
      </n-card>

      <!-- 最新资讯 -->
      <n-card title="最新资讯" :bordered="false" class="section-card">
        <n-grid :cols="2" :x-gap="24" :y-gap="24" responsive="screen">
          <n-gi v-for="news in newsList" :key="news.id" class="news-gi">
            <n-card hoverable class="news-card" :bordered="false">
              <template #header>
                <div class="news-title">{{ news.title }}</div>
              </template>
              <div class="news-content">
                <p>{{ news.content }}</p>
                <div class="news-meta">
                  <span class="news-date">{{ news.date }}</span>
                  <n-button type="primary" size="tiny" ghost @click="handleNewsClick(news.id)">
                    查看详情
                  </n-button>
                </div>
              </div>
            </n-card>
          </n-gi>
        </n-grid>
      </n-card>
    </n-space>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { NIcon, useMessage } from 'naive-ui'
import {
  ScanOutline as ScanIcon,
  CartOutline as CartIcon
} from '@vicons/ionicons5'

const router = useRouter()
const message = useMessage()

const visualItems = ['📸', '🧠', '💡', '🛒', '👨‍🌾', '📅']

const features = [
  {
    key: 'detection',
    title: '病虫害识别',
    description: '上传图片，AI智能识别病虫害类型，提供专业防治方案。',
    icon: '🔍',
    color: '#18a058',
    path: '/detection'
  },
  {
    key: 'shop',
    title: '农资商城',
    description: '优质农药化肥，线上选购线下提货，质量有保障。',
    icon: '🛒',
    color: '#2080f0',
    path: '/shop'
  },
  {
    key: 'expert',
    title: '专家服务',
    description: '预约农业专家，获取专业指导，解决种植难题。',
    icon: '👨‍🌾',
    color: '#f0a020',
    path: '/expert'
  },
  {
    key: 'planting',
    title: '种植计划',
    description: '科学规划种植，提高农业效益，管理更轻松。',
    icon: '📅',
    color: '#8080f0',
    path: '/planting'
  },
  {
    key: 'weather',
    title: '气象服务',
    description: '实时天气信息，助力科学种植，规避气象风险。',
    icon: '🌤️',
    color: '#f08080',
    path: '/weather'
  },
  {
    key: 'knowledge',
    title: '知识中心',
    description: '农业种植知识，病虫害防治技术，学习更便捷。',
    icon: '📚',
    color: '#80f080',
    path: '/knowledge'
  }
]

const advantages = [
  {
    key: 'accuracy',
    title: '精准识别',
    description: '基于AI技术，病虫害识别准确率高达95%以上。',
    icon: '🎯',
    color: '#18a058'
  },
  {
    key: 'professional',
    title: '专业方案',
    description: '由农业专家团队提供专业防治方案。',
    icon: '👨‍🎓',
    color: '#2080f0'
  },
  {
    key: 'convenient',
    title: '便捷服务',
    description: '线上操作，线下提货，一站式服务更便捷。',
    icon: '🚀',
    color: '#f0a020'
  }
]

const stats = [
  { label: '累计识别次数', value: 12580, suffix: '次' },
  { label: '注册用户', value: 3256, suffix: '人' },
  { label: '专家数量', value: 128, suffix: '位' },
  { label: '商品种类', value: 456, suffix: '种' }
]

const newsList = [
  {
    id: 1,
    title: '2024年水稻病虫害防控技术要点',
    content: '春季是水稻病虫害高发期，农民朋友们需要注意以下几点...',
    date: '2024-03-15'
  },
  {
    id: 2,
    title: '新型农药使用注意事项',
    content: '新型农药具有高效、低毒、环保等特点，但使用时需要注意...',
    date: '2024-03-10'
  },
  {
    id: 3,
    title: '专家解读：气候变化对农业生产的影响',
    content: '随着全球气候变化，农业生产面临着新的挑战...',
    date: '2024-03-05'
  },
  {
    id: 4,
    title: '春季作物种植技术指南',
    content: '春季是一年中最适合种植的季节，以下是几种常见作物的种植技术...',
    date: '2024-02-28'
  }
]

const handleFeatureClick = (path) => {
  router.push(path)
}

const handleNewsClick = (id) => {
  message.info(`查看资讯 ${id}`)
}
</script>

<style scoped>
/* 全局动画 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-20px);
  }
  60% {
    transform: translateY(-10px);
  }
}

/* 基础样式 */
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  animation: fadeInUp 0.6s ease-out;
}

/* 欢迎横幅 */
.welcome-card {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border-radius: 16px;
  overflow: hidden;
  background: white;
}

.welcome-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60px 40px;
  gap: 60px;
  background: linear-gradient(135deg, #f7fff9 0%, #f0f9ff 100%);
}

.welcome-content {
  flex: 1;
}

.welcome-title {
  font-size: 36px;
  color: #1a365d;
  margin-bottom: 20px;
  font-weight: 700;
  line-height: 1.2;
}

.welcome-subtitle {
  font-size: 18px;
  color: #4a5568;
  margin-bottom: 36px;
  line-height: 1.6;
  max-width: 600px;
  font-weight: 400;
}

/* 功能按钮 */
.feature-button {
  transition: all 0.3s ease;
  border-radius: 8px;
}

.feature-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

/* 视觉元素 */
.welcome-visual {
  flex: 0 0 320px;
}

.visual-content {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  background: rgba(255, 255, 255, 0.8);
  padding: 32px;
  border-radius: 20px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}

.visual-item {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 52px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transition: all 0.4s ease;
  animation: fadeInUp 0.6s ease-out, bounce 2s infinite;
}

.visual-item:hover {
  transform: translateY(-6px) scale(1.05);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

/* 板块标题卡片 */
.section-card {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border-radius: 16px;
}

.section-card :deep(.n-card__header) {
  padding: 20px 24px;
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

/* 平台优势 */
.advantage-gi {
  animation: fadeInUp 0.6s ease-out;
}

.advantage-item {
  text-align: center;
  padding: 32px 24px;
  background: white;
  border-radius: 16px;
  transition: all 0.4s ease;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out;
}

.advantage-item:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}

.advantage-icon {
  width: 72px;
  height: 72px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 36px;
  margin: 0 auto 20px;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.advantage-item h3 {
  font-size: 20px;
  color: #333;
  margin-bottom: 12px;
  font-weight: 600;
}

.advantage-item p {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

/* 功能卡片 */
.feature-gi {
  animation: fadeInUp 0.6s ease-out;
}

.feature-card {
  transition: all 0.4s ease;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}

.feature-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px 12px;
}

.feature-icon {
  width: 48px;
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.feature-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.feature-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0 24px 24px;
}

.feature-content p {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  flex: 1;
}

/* 数据统计 */
.stat-gi {
  animation: fadeInUp 0.6s ease-out;
}

.stat-item {
  text-align: center;
  padding: 32px 24px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  animation: fadeInUp 0.6s ease-out;
}

.stat-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.stat-suffix {
  font-size: 18px;
  color: #999;
}

/* 资讯卡片 */
.news-gi {
  animation: fadeInUp 0.6s ease-out;
}

.news-card {
  transition: all 0.4s ease;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.news-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.news-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}

.news-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.news-content p {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.news-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.news-date {
  font-size: 12px;
  color: #999;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .welcome-banner {
    flex-direction: column;
    text-align: center;
    padding: 32px 20px;
    gap: 32px;
  }
  
  .welcome-visual {
    margin-top: 0;
    flex: 1;
  }
  
  .welcome-title {
    font-size: 28px;
  }
  
  .welcome-subtitle {
    font-size: 16px;
    margin-bottom: 28px;
  }
  
  .visual-content {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    padding: 24px;
  }
  
  .visual-item {
    font-size: 40px;
  }
  
  .n-grid {
    grid-template-columns: repeat(1, 1fr) !important;
  }
  
  .advantage-item,
  .stat-item {
    padding: 24px 16px;
  }
  
  .advantage-icon {
    width: 60px;
    height: 60px;
    font-size: 30px;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .welcome-banner {
    padding: 48px 32px;
    gap: 40px;
  }
  
  .welcome-title {
    font-size: 32px;
  }
  
  .visual-content {
    gap: 16px;
    padding: 28px;
  }
  
  .n-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
  
  .advantage-gi,
  .feature-gi,
  .stat-gi,
  .news-gi {
    animation-delay: 0.1s;
  }
}
</style>