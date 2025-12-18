<template>
  <n-layout>
    <app-header />
    <n-layout has-sider>
      <app-sidebar />
      <n-layout-content class="detection-content">
        <page-header title="病虫害识别" />

        <n-card>
          <n-tabs type="line" animated>
            <n-tab-pane name="upload" tab="图片识别">
              <upload-section @upload-success="handleUploadSuccess" />
            </n-tab-pane>
            <n-tab-pane name="camera" tab="实时拍摄">
              <camera-section @capture-success="handleUploadSuccess" />
            </n-tab-pane>
          </n-tabs>
        </n-card>

        <!-- 识别结果 -->
        <detection-result
          v-if="detectionStore.currentResult"
          :result="detectionStore.currentResult"
          @buy-products="handleBuyProducts"
          @consult-expert="handleConsultExpert"
        />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
import { useDetectionStore } from '@/stores/detection'
import AppHeader from '@/components/common/AppHeader.vue'
import AppSidebar from '@/components/common/AppSidebar.vue'
import PageHeader from '@/components/common/PageHeader.vue'
import UploadSection from '@/components/detection/UploadSection.vue'
import DetectionResult from '@/components/detection/DetectionResult.vue'
import CameraSection from '@/components/detection/CameraSection.vue'

const detectionStore = useDetectionStore()

const handleUploadSuccess = (result: any) => {
  detectionStore.currentResult = result
}

const handleBuyProducts = (productIds: number[]) => {
  // 跳转到商品页面
  router.push('/products')
}

const handleConsultExpert = () => {
  router.push('/experts/appointment')
}
</script>

<style scoped>
.detection-content {
  padding: 20px;
}
</style>
