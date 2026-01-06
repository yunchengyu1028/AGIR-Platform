<template>
  <div class="detection-container">
    <n-space vertical size="large">
      <!-- 上传区域 -->
      <n-card title="🔍 病虫害识别" size="large">
        <n-space vertical size="medium">
          <!-- 状态提示 -->
          <n-alert v-if="detectionStore.error" type="error" title="识别错误">
            {{ detectionStore.error }}
          </n-alert>

          <n-upload
            ref="uploadRef"
            :max="1"
            accept="image/*"
            :show-file-list="false"
            :disabled="detectionStore.loading"
            @change="handleFileSelect"
          >
            <n-upload-dragger>
              <div style="margin-bottom: 12px">
                <n-icon size="48" :depth="3">
                  <component :is="CloudUploadIcon" />
                </n-icon>
              </div>
              <n-text style="font-size: 16px">
                {{ detectionStore.loading ? '正在识别中...' : '点击或者拖动文件到该区域来上传' }}
              </n-text>
              <n-p depth="3" style="margin: 8px 0 0 0">
                支持 JPG、PNG、JPEG 格式的图片文件，最大 5MB
              </n-p>
            </n-upload-dragger>
          </n-upload>

          <!-- 图片预览 -->
          <div v-if="imagePreview" class="image-preview">
            <n-image :src="imagePreview" width="300" preview-disabled />
            <div v-if="detectionStore.loading" class="loading-overlay">
              <n-spin size="large" />
              <div style="margin-top: 8px">AI分析中，请稍候...</div>
            </div>
          </div>

          <!-- 操作按钮 -->
          <n-space>
            <n-button
              type="primary"
              size="large"
              :loading="detectionStore.loading"
              :disabled="!imageFile || detectionStore.loading"
              @click="handleUpload"
            >
              {{ detectionStore.loading ? '识别中...' : '开始识别' }}
            </n-button>
            <n-button size="large" :disabled="detectionStore.loading" @click="resetUpload">
              重新上传
            </n-button>
          </n-space>
        </n-space>
      </n-card>

      <!-- 识别结果 -->
      <n-card v-if="result" ref="resultCardRef" title="📋 识别结果" size="large">
        <n-space vertical size="medium">
          <!-- 基本信息 -->
          <n-descriptions :column="2" bordered label-placement="left">
            <n-descriptions-item label="病虫害类型">
              <n-tag :type="result.isHealthy ? 'success' : 'warning'" size="large" :bordered="false">
                {{ result.pestName }}
              </n-tag>
            </n-descriptions-item>
            <n-descriptions-item label="置信度">
              <n-tag :type="getConfidenceColor(result.confidence)" size="large" :bordered="false">
                {{ (result.confidence * 100).toFixed(1) }}%
              </n-tag>
            </n-descriptions-item>
            <n-descriptions-item label="识别时间">
              <n-text depth="3">{{ new Date(result.detectTime).toLocaleString() }}</n-text>
            </n-descriptions-item>
          </n-descriptions>

          <!-- 健康状态提示 -->
          <n-alert v-if="result.isHealthy" type="success" title="✅ 健康状态">
            当前植物生长状况良好，无明显病虫害迹象。建议继续保持良好的养护管理。
          </n-alert>

          <!-- 置信度警告 -->
          <n-alert v-if="result.confidence < 0.6" type="warning" title="⚠️ 置信度较低">
            本次识别的置信度较低，建议尝试更清晰的图片或从多个角度拍摄，也可以咨询专家进行确认。
          </n-alert>

          <!-- 症状表现（当前格式的核心内容） -->
          <n-card title="🔍 症状表现" embedded>
            <n-scrollbar style="max-height: 180px;">
              <div style="line-height: 1.8; padding-right: 8px;">
                <n-text style="white-space: pre-wrap;">{{ result.symptoms }}</n-text>
              </div>
            </n-scrollbar>
          </n-card>

          <!-- 防治方案（当前格式的核心内容） -->
          <n-card title="🛡️ 防治方案" embedded>
            <n-scrollbar style="max-height: 200px;">
              <div style="line-height: 2; padding-right: 8px;">
                <n-text style="white-space: pre-wrap;">{{ result.treatmentPlan.steps.join('；') }}</n-text>
              </div>
            </n-scrollbar>
          </n-card>

          <!-- 推荐药剂（当前格式特有） -->
          <n-card v-if="result.treatmentPlan.recommendedProducts && result.treatmentPlan.recommendedProducts.length > 0"
                  title="💊 推荐药剂" embedded>
            <n-space vertical size="small">
              <n-text v-for="product in result.treatmentPlan.recommendedProducts" :key="product.id">
                • {{ product.name }}
              </n-text>
              <n-text type="info" style="font-size: 12px; margin-top: 4px;">
                💡 注意轮换用药，避免产生抗药性
              </n-text>
            </n-space>
          </n-card>

          <!-- 完整原始内容（可选展开） -->
          <n-collapse v-if="result.rawContent">
            <n-collapse-item title="📊 查看完整AI分析报告" name="1">
              <n-scrollbar style="max-height: 250px;">
                <div style="line-height: 1.8; padding: 8px; background: #fafafa; border-radius: 6px;">
                  <n-text style="white-space: pre-wrap; font-size: 13px;">{{ result.rawContent }}</n-text>
                </div>
              </n-scrollbar>
            </n-collapse-item>
          </n-collapse>

          <!-- 温馨提示 -->
          <n-card title="💡 温馨提示" embedded>
            <n-space vertical size="small">
              <n-text>1. {{ result.isHealthy ? '继续保持良好的养护习惯' : '建议及时采取防治措施，避免病虫害扩散' }}</n-text>
              <n-text>2. 如有疑问，可咨询农业专家获取更详细的指导</n-text>
              <n-text>3. 使用农药时请注意安全间隔期和使用说明</n-text>
              <n-text type="info" style="font-size: 12px; margin-top: 8px;">
                💡 当前使用智能解析模式，自动提取关键信息
              </n-text>
            </n-space>
          </n-card>
        </n-space>
      </n-card>
    </n-space>
  </div>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue'
import { useDetectionStore } from '@/stores/detection'
import { useMessage } from 'naive-ui'
import { CloudUploadOutline as CloudUploadIcon } from '@vicons/ionicons5'

const detectionStore = useDetectionStore()
const message = useMessage()

const uploadRef = ref()
const imageFile = ref(null)
const imagePreview = ref('')
const result = ref(null)
const resultCardRef = ref(null)

// 监听结果变化，自动滚动到结果区域
watch(result, async (newResult) => {
  if (newResult) {
    await nextTick()
    // 滚动到结果卡片（使用$el获取组件的根DOM元素）
    if (resultCardRef.value && resultCardRef.value.$el) {
      resultCardRef.value.$el.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }
})

const handleFileSelect = (options) => {
  const { file } = options
  if (file.file) {
    // 验证文件类型
    if (!file.file.type.startsWith('image/')) {
      message.error('请上传图片文件')
      return
    }

    // 验证文件大小 (5MB)
    const maxSize = 5 * 1024 * 1024
    if (file.file.size > maxSize) {
      message.error('图片文件过大，请上传小于5MB的图片')
      return
    }

    imageFile.value = file.file
    // 创建预览URL
    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreview.value = e.target?.result
    }
    reader.readAsDataURL(file.file)

    // 清除之前的错误和结果
    detectionStore.error = null
    result.value = null
  }
}

const handleUpload = async () => {
  if (!imageFile.value) {
    message.warning('请先选择图片')
    return
  }

  try {
    const uploadResult = await detectionStore.uploadImage(imageFile.value)

    if (uploadResult) {
      result.value = uploadResult
      // 根据解析模式显示不同提示
      if (uploadResult.isStandardFormat) {
        message.success('识别完成！标准格式解析')
      } else if (uploadResult.rawContent) {
        message.success('识别完成！文本格式解析')
      } else {
        message.success('识别完成！')
      }
    } else {
      // 如果返回null，说明有错误，error已经在store中设置
      const errorMsg = detectionStore.error || '识别失败，请重试'
      message.error(errorMsg)
    }
  } catch (error) {
    const errorMsg = error?.message || detectionStore.error || '识别失败，请重试'
    message.error(errorMsg)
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
  padding: 20px 0;
}

.image-preview {
  position: relative;
  text-align: center;
  padding: 16px;
  border: 1px dashed #d9d9d9;
  border-radius: 8px;
  background: #fafafa;
  transition: all 0.3s ease;
}

.image-preview:hover {
  border-color: #18a058;
  background: #f0fdf4;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  backdrop-filter: blur(2px);
}

.product-card {
  transition: transform 0.2s ease;
}

.product-card:hover {
  transform: translateY(-2px);
}

/* 优化按钮样式 */
.n-button {
  transition: all 0.2s ease;
}

/* 优化描述列表 */
.n-descriptions {
  background: #fafafa;
  border-radius: 6px;
}

/* 优化步骤条 */
.n-steps {
  padding: 8px 0;
}

/* 优化滚动条和长文本 */
.n-scrollbar {
  background: #fafafa;
  border-radius: 6px;
}

/* 优化折叠面板 */
.n-collapse {
  background: #fafafa;
  border-radius: 6px;
}

.n-collapse-item {
  border-radius: 6px;
}

/* 响应式设计 */
@media (max-width: 600px) {
  .detection-container {
    padding: 10px;
  }

  .image-preview {
    padding: 12px;
  }

  .n-card {
    border-radius: 8px;
  }

  /* 移动端优化长文本显示 */
  .n-scrollbar {
    max-height: 150px !important;
  }
}
</style>