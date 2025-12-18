<template>
  <n-layout>
    <app-header />
    <n-layout has-sider>
      <app-sidebar />
      <n-layout-content class="home-content">
        <page-header title="首页" />

        <n-grid :cols="4" :x-gap="16" :y-gap="16" class="stats-grid">
          <n-gi>
            <n-card title="今日识别次数">
              <n-statistic :value="stats.todayDetections" />
            </n-card>
          </n-gi>
          <n-gi>
            <n-card title="待处理订单">
              <n-statistic :value="stats.pendingOrders" />
            </n-card>
          </n-gi>
          <n-gi>
            <n-card title="专家在线">
              <n-statistic :value="stats.onlineExperts" />
            </n-card>
          </n-gi>
          <n-gi>
            <n-card title="我的积分">
              <n-statistic :value="userStore.user?.points || 0" />
            </n-card>
          </n-gi>
        </n-grid>

        <n-grid :cols="2" :x-gap="16" :y-gap="16" class="action-grid">
          <n-gi>
            <n-card title="快速识别" class="action-card">
              <template #header-extra>
                <n-button type="primary" @click="$router.push('/detection')"> 开始识别 </n-button>
              </template>
              <p>上传病虫害图片，立即获取专业识别结果和防治方案</p>
            </n-card>
          </n-gi>
          <n-gi>
            <n-card title="专家服务" class="action-card">
              <template #header-extra>
                <n-button type="primary" @click="$router.push('/experts')"> 预约专家 </n-button>
              </template>
              <p>遇到复杂问题？预约农业专家上门指导</p>
            </n-card>
          </n-gi>
        </n-grid>

        <!-- 最近识别记录 -->
        <n-card title="最近识别记录" class="recent-card">
          <n-data-table :columns="recentColumns" :data="recentDetections" :loading="loading" />
          <template #footer>
            <n-button text @click="$router.push('/detection/history')"> 查看全部记录 </n-button>
          </template>
        </n-card>
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { useDetectionStore } from '@/stores/detection'
import AppHeader from '@/components/common/AppHeader.vue'
import AppSidebar from '@/components/common/AppSidebar.vue'
import PageHeader from '@/components/common/PageHeader.vue'

const userStore = useUserStore()
const detectionStore = useDetectionStore()

const stats = ref({
  todayDetections: 0,
  pendingOrders: 0,
  onlineExperts: 5,
})

const recentDetections = ref([])
const loading = ref(false)

const recentColumns = [
  { title: '病虫害', key: 'pestName' },
  {
    title: '置信度',
    key: 'confidence',
    render: (row: any) => `${(row.confidence * 100).toFixed(1)}%`,
  },
  { title: '识别时间', key: 'detectTime' },
  { title: '状态', key: 'status', render: (row: any) => (row.status === 1 ? '已防治' : '未处理') },
]

onMounted(async () => {
  await loadRecentDetections()
})

const loadRecentDetections = async () => {
  loading.value = true
  try {
    const result = await detectionStore.loadHistory(1, 5)
    recentDetections.value = result.records
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.home-content {
  padding: 20px;
  min-height: calc(100vh - 64px);
}

.stats-grid,
.action-grid {
  margin-bottom: 20px;
}

.action-card {
  height: 120px;
}

.recent-card {
  margin-top: 20px;
}
</style>
