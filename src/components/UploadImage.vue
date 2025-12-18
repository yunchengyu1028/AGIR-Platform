<template>
  <div class="upload-container">
    <n-upload
      action="/api/detection/upload"
      :headers="headers"
      :data="uploadData"
      :file-list="fileList"
      :default-file-list="fileList"
      @finish="handleFinish"
      @error="handleError"
      @before-upload="beforeUpload"
      accept="image/*"
      list-type="image-card"
      :max="1"
    >
      <n-upload-dragger>
        <div style="margin-bottom: 12px">
          <n-icon size="48" :depth="3">
            <archive-icon />
          </n-icon>
        </div>
        <n-text style="font-size: 16px"> 点击或者拖动图片到该区域来上传 </n-text>
        <n-p depth="3" style="margin: 8px 0 0 0"> 支持 jpg、png 格式，大小不超过 10MB </n-p>
      </n-upload-dragger>
    </n-upload>

    <n-space vertical v-if="uploading">
      <n-progress type="line" :percentage="uploadProgress" />
      <n-text>正在上传和识别中...</n-text>
    </n-space>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMessage } from 'naive-ui'
import { ArchiveOutline as ArchiveIcon } from '@vicons/ionicons5'

const message = useMessage()
const emit = defineEmits(['upload-success', 'upload-error'])

const fileList = ref([])
const uploading = ref(false)
const uploadProgress = ref(0)

const headers = computed(() => ({
  Authorization: `Bearer ${localStorage.getItem('token')}`,
}))

const uploadData = computed(() => ({
  location: '用户位置', // 可以从GPS获取
  timestamp: Date.now(),
}))

const beforeUpload = (data: { file: File }) => {
  uploading.value = true
  uploadProgress.value = 0
  // 模拟上传进度
  const interval = setInterval(() => {
    uploadProgress.value += 10
    if (uploadProgress.value >= 90) {
      clearInterval(interval)
    }
  }, 200)
  return true
}

const handleFinish = ({ file, event }: any) => {
  uploading.value = false
  uploadProgress.value = 100
  try {
    const response = JSON.parse(event.target.response)
    if (response.success) {
      message.success('识别成功')
      emit('upload-success', response.data)
    } else {
      message.error('识别失败：' + response.message)
      emit('upload-error', response.message)
    }
  } catch (error) {
    message.error('解析响应失败')
    emit('upload-error', '解析响应失败')
  }
}

const handleError = () => {
  uploading.value = false
  message.error('上传失败')
  emit('upload-error', '上传失败')
}
</script>
