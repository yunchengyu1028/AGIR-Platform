<template>
  <n-card v-if="result" title="识别结果" class="result-card">
    <n-grid :cols="2" :x-gap="16">
      <n-gi>
        <n-image :src="result.imageUrl" :alt="result.pestName" width="100%" object-fit="cover" />
      </n-gi>
      <n-gi>
        <n-space vertical>
          <n-tag :type="getConfidenceType(result.confidence)" size="large">
            置信度: {{ (result.confidence * 100).toFixed(1) }}%
          </n-tag>

          <n-h2>{{ result.pestName }}</n-h2>

          <n-alert title="病害描述" type="info">
            {{ result.treatmentPlan.description }}
          </n-alert>

          <n-card title="防治方案" size="small">
            <n-timeline>
              <n-timeline-item
                v-for="(step, index) in result.treatmentPlan.steps"
                :key="index"
                :type="getStepType(index)"
                :title="`步骤 ${index + 1}`"
              >
                {{ step }}
              </n-timeline-item>
            </n-timeline>
          </n-card>

          <n-card
            title="推荐农资"
            size="small"
            v-if="result.treatmentPlan.recommendedProducts.length"
          >
            <n-space>
              <n-tag
                v-for="productId in result.treatmentPlan.recommendedProducts"
                :key="productId"
                type="primary"
                @click="handleProductClick(productId)"
              >
                {{ getProductName(productId) }}
              </n-tag>
            </n-space>
          </n-card>

          <n-space>
            <n-button type="primary" @click="handleBuyProducts"> 购买推荐农资 </n-button>
            <n-button @click="handleConsultExpert"> 预约专家指导 </n-button>
            <n-button @click="handleSavePlan"> 保存防治方案 </n-button>
          </n-space>
        </n-space>
      </n-gi>
    </n-grid>
  </n-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProductStore } from '@/stores/product'

interface Props {
  result: any
}

const props = defineProps<Props>()
const emit = defineEmits(['buy-products', 'consult-expert'])

const productStore = useProductStore()

const getConfidenceType = (confidence: number) => {
  if (confidence > 0.9) return 'success'
  if (confidence > 0.7) return 'warning'
  return 'error'
}

const getStepType = (index: number) => {
  const types = ['default', 'success', 'info', 'warning']
  return types[index % types.length]
}

const getProductName = (productId: number) => {
  const product = productStore.products.find((p) => p.id === productId)
  return product?.name || `产品${productId}`
}

const handleProductClick = (productId: number) => {
  router.push(`/products/${productId}`)
}

const handleBuyProducts = () => {
  emit('buy-products', props.result.treatmentPlan.recommendedProducts)
}

const handleConsultExpert = () => {
  emit('consult-expert')
}

const handleSavePlan = () => {
  // 保存方案逻辑
}
</script>
