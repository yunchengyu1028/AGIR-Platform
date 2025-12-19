<template>
  <div class="home-container">
    <n-space vertical :size="24">
      <!-- 欢迎横幅 -->
      <n-card>
        <div class="welcome-banner">
          <div class="welcome-content">
            <h1>欢迎使用农业病虫害防治平台</h1>
            <p>智能识别病虫害，提供专业防治方案，助力农业增产增收</p>
          </div>
          <div class="welcome-image">
            🌾
          </div>
        </div>
      </n-card>

      <!-- 功能卡片 -->
      <n-grid :cols="3" :x-gap="16" :y-gap="16" responsive="screen">
        <n-gi v-for="feature in features" :key="feature.key">
          <n-card 
            hoverable 
            class="feature-card"
            @click="handleFeatureClick(feature.path)"
          >
            <div class="feature-content">
              <div class="feature-icon" :style="{ color: feature.color }">
                {{ feature.icon }}
              </div>
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.description }}</p>
            </div>
          </n-card>
        </n-gi>
      </n-grid>

      <!-- 数据统计 -->
      <n-card title="平台数据">
        <n-grid :cols="4" :x-gap="16">
          <n-gi v-for="stat in stats" :key="stat.label">
            <n-statistic :label="stat.label" :value="stat.value">
              <template #suffix>
                {{ stat.suffix }}
              </template>
            </n-statistic>
          </n-gi>
        </n-grid>
      </n-card>
    </n-space>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const features = [
  {
    key: 'detection',
    title: '病虫害识别',
    description: '上传图片，AI智能识别病虫害类型',
    icon: '🔍',
    color: '#18a058',
    path: '/detection'
  },
  {
    key: 'shop',
    title: '农资商城',
    description: '优质农药化肥，线上选购线下提货',
    icon: '🛒',
    color: '#2080f0',
    path: '/shop'
  },
  {
    key: 'expert',
    title: '专家服务',
    description: '预约农业专家，获取专业指导',
    icon: '👨‍🌾',
    color: '#f0a020',
    path: '/expert'
  }
]

const stats = [
  { label: '累计识别次数', value: 12580, suffix: '次' },
  { label: '注册用户', value: 3256, suffix: '人' },
  { label: '专家数量', value: 128, suffix: '位' },
  { label: '商品种类', value: 456, suffix: '种' }
]

const handleFeatureClick = (path) => {
  router.push(path)
}
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
}

.welcome-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
}

.welcome-content h1 {
  font-size: 28px;
  color: #333;
  margin-bottom: 12px;
}

.welcome-content p {
  font-size: 16px;
  color: #666;
}

.welcome-image {
  font-size: 80px;
}

.feature-card {
  cursor: pointer;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.feature-content {
  text-align: center;
  padding: 20px 0;
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.feature-content h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 8px;
}

.feature-content p {
  font-size: 14px;
  color: #666;
}

@media (max-width: 768px) {
  .welcome-banner {
    flex-direction: column;
    text-align: center;
  }
  
  .welcome-image {
    margin-top: 20px;
  }
}
</style>