<template>
  <div class="detection-container">
    <n-space vertical size="large">
      <!-- 上传区域 -->
      <n-card title="🔍 病虫害识别" size="large">
        <n-space vertical size="medium">
          <n-upload
            ref="uploadRef"
            :max="1"
            accept="image/*"
            :show-file-list="false"
            @change="handleFileSelect"
          >
            <n-upload-dragger>
              <div style="margin-bottom: 12px">
                <n-icon size="48" :depth="3">
                  <component :is="CloudUploadIcon" />
                </n-icon>
              </div>
              <n-text style="font-size: 16px">点击或者拖动文件到该区域来上传</n-text>
              <n-p depth="3" style="margin: 8px 0 0 0">
                支持 JPG、PNG、JPEG 格式的图片文件
              </n-p>
            </n-upload-dragger>
          </n-upload>

          <!-- 图片预览 -->
          <div v-if="imagePreview" class="image-preview">
            <n-image :src="imagePreview" width="300" />
          </div>

          <!-- 操作按钮 -->
          <n-space>
            <n-button
              type="primary"
              size="large"
              :loading="detectionStore.loading"
              :disabled="!imageFile"
              @click="handleUpload"
            >
              开始识别
            </n-button>
            <n-button size="large" @click="resetUpload">重新上传</n-button>
          </n-space>
        </n-space>
      </n-card>

      <!-- 识别结果 -->
      <n-card v-if="result" title="📋 识别结果" size="large">
        <n-space vertical size="medium">
          <!-- 基本信息 -->
          <n-descriptions :column="2" bordered>
            <n-descriptions-item label="病虫害名称">
              <n-tag type="primary" size="large">{{ result.pestName }}</n-tag>
            </n-descriptions-item>
            <n-descriptions-item label="置信度">
              <n-tag :type="getConfidenceColor(result.confidence)" size="large">
                {{ (result.confidence * 100).toFixed(1) }}%
              </n-tag>
            </n-descriptions-item>
            <n-descriptions-item label="作物类型">{{ result.cropType }}</n-descriptions-item>
            <n-descriptions-item label="识别时间">
              {{ new Date(result.detectTime).toLocaleString() }}
            </n-descriptions-item>
          </n-descriptions>

          <!-- 病害描述 -->
          <n-alert type="info" title="病害描述">
            {{ result.description }}
          </n-alert>

          <!-- 症状表现 -->
          <n-alert type="warning" title="症状表现">
            {{ result.symptoms }}
          </n-alert>

          <!-- 防治方案 -->
          <n-card title="🛡️ 防治方案" embedded>
            <n-steps vertical :current="1">
              <n-step
                v-for="(step, index) in result.treatmentPlan.steps"
                :key="index"
                :title="`步骤 ${index + 1}`"
                :description="step"
              />
            </n-steps>
          </n-card>

          <!-- 推荐农资 -->
          <n-card v-if="result.treatmentPlan.recommendedProducts" title="🛒 推荐农资" embedded>
            <n-grid :cols="2" :x-gap="12" :y-gap="12">
              <n-gi v-for="product in result.treatmentPlan.recommendedProducts" :key="product.id">
                <n-card size="small" hoverable>
                  <n-space>
                    <div>
                      <n-text strong>{{ product.name }}</n-text>
                      <br />
                      <n-text type="success">￥{{ product.price.toFixed(2) }}</n-text>
                    </div>
                    <n-button type="primary" size="small" @click="$router.push('/shop')">购买</n-button>
                  </n-space>
                </n-card>
              </n-gi>
            </n-grid>
          </n-card>
        </n-space>
      </n-card>
    </n-space>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useDetectionStore } from '@/stores/detection'
import { useMessage } from 'naive-ui'
import { CloudUploadOutline as CloudUploadIcon } from '@vicons/ionicons5'

const detectionStore = useDetectionStore()
const message = useMessage()

const uploadRef = ref()
const imageFile = ref(null)
const imagePreview = ref('')
const result = ref(null)

const handleFileSelect = (options) => {
  const { file } = options
  if (file.file) {
    imageFile.value = file.file
    // 创建预览URL
    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreview.value = e.target?.result
    }
    reader.readAsDataURL(file.file)
  }
}

const handleUpload = async () => {
  if (!imageFile.value) {
    message.warning('请先选择图片')
    return
  }

  try {
    result.value = await detectionStore.uploadImage(imageFile.value)
    message.success('识别完成')
  } catch (error) {
    message.error('识别失败，请重试')
  }
}

const resetUpload = () => {
  imageFile.value = null
  imagePreview.value = ''
  result.value = null
  uploadRef.value?.clear()
}

const getConfidenceColor = (confidence) => {
  if (confidence >= 0.8) return 'success'
  if (confidence >= 0.6) return 'warning'
  return 'error'
}
</script>

<style scoped>
.detection-container {
  max-width: 800px;
  margin: 0 auto;
}

.image-preview {
  text-align: center;
  padding: 16px;
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
}
</style>