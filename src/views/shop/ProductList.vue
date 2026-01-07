<template>
  <div class="shop-container">
    <n-space vertical size="large">
      <!-- 页面标题 -->
      <div class="page-header">
        <h2>🛒 农资商城</h2>
        <p>优质农药化肥，线上选购线下提货</p>
      </div>

      <!-- 分类筛选 -->
      <n-card>
        <n-space>
          <n-button
            :type="selectedCategory === null ? 'primary' : 'default'"
            @click="handleCategoryChange(null)"
          >
            全部商品
          </n-button>
          <n-button
            :type="selectedCategory === 'PESTICIDE' ? 'primary' : 'default'"
            @click="handleCategoryChange('PESTICIDE')"
          >
            农药
          </n-button>
          <n-button
            :type="selectedCategory === 'FERTILIZER' ? 'primary' : 'default'"
            @click="handleCategoryChange('FERTILIZER')"
          >
            肥料
          </n-button>
          <n-button
            :type="selectedCategory === 'TOOL' ? 'primary' : 'default'"
            @click="handleCategoryChange('TOOL')"
          >
            工具
          </n-button>
          <n-button
            :type="selectedCategory === 'SEED' ? 'primary' : 'default'"
            @click="handleCategoryChange('SEED')"
          >
            种子
          </n-button>
        </n-space>
      </n-card>

      <!-- 商品列表 -->
      <n-spin :show="productStore.loading">
        <n-grid :cols="3" :x-gap="16" :y-gap="16" responsive="screen">
          <n-gi v-for="product in productStore.products" :key="product.id">
            <n-card hoverable class="product-card">
              <div class="product-tags">
                <n-tag
                  :key="product.category"
                  size="small"
                  type="success"
                >
                  {{ getCategoryLabel(product.category) }}
                </n-tag>
              </div>

              <div class="product-info">
                <h3 class="product-name">{{ product.name }}</h3>
                <p class="product-description">{{ product.description || '暂无描述' }}</p>

                <div class="product-price">
                  <span class="current-price">￥{{ (Number(product.price) || 0).toFixed(2) }}</span>
                  <span v-if="product.pointsPrice > 0" class="points-price">
                    {{ product.pointsPrice }} 积分
                  </span>
                </div>

                <div class="product-stats">
                  <n-space>
                    <span>库存: {{ product.stock }}</span>
                    <span :class="{ 'in-stock': product.stock > 0, 'out-of-stock': product.stock <= 0 }">
                      {{ product.stock > 0 ? '有货' : '缺货' }}
                    </span>
                  </n-space>
                </div>

                <div class="product-actions">
                  <n-button
                    type="primary"
                    block
                    @click="handleBuyProduct(product)"
                    :disabled="product.stock <= 0"
                  >
                    {{ product.stock > 0 ? '购买' : '缺货' }}
                  </n-button>
                </div>
              </div>
            </n-card>
          </n-gi>
        </n-grid>
      </n-spin>

      <!-- 空状态 -->
      <n-empty v-if="!productStore.loading && productStore.products.length === 0"
               description="暂无商品" />
    </n-space>

    <!-- 选择提货点对话框 -->
    <n-modal
      v-model:show="showPickupModal"
      title="选择提货点"
      preset="dialog"
      :close-on-esc="false"
      :close-on-click-modal="false"
      @positive-click="confirmPickup"
      @negative-click="showPickupModal = false"
      positive-text="确认"
      negative-text="取消"
    >
      <div class="pickup-info">
        <p>您选择了商品：<strong>{{ selectedProduct?.name }}</strong></p>
        <p>价格：<strong>￥{{ (Number(selectedProduct?.price) || 0).toFixed(2) }}</strong></p>
      </div>
      <n-divider />
      <n-form ref="pickupFormRef" :model="pickupForm" :rules="pickupFormRules">
        <n-form-item label="选择提货点" path="pickupPointId">
          <n-select
            v-model:value="pickupForm.pickupPointId"
            placeholder="请选择提货点"
            :options="pickupPointOptions"
            :loading="loadingPickupPoints"
          />
        </n-form-item>
      </n-form>
    </n-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useProductStore } from '@/stores/product'
import { useMessage } from 'naive-ui'

const productStore = useProductStore()
const message = useMessage()

const selectedCategory = ref(null)
const showPickupModal = ref(false)
const selectedProduct = ref(null)
const pickupFormRef = ref(null)
const loadingPickupPoints = ref(false)
const pickupPointOptions = ref([])

const pickupForm = reactive({
  pickupPointId: null,
})

const pickupFormRules = {
  pickupPointId: [
    { required: true, message: '请选择提货点', trigger: 'change' },
  ],
}

const categoryMap = {
  PESTICIDE: '农药',
  FERTILIZER: '肥料',
  TOOL: '工具',
  SEED: '种子',
}

const getCategoryLabel = (category) => {
  return categoryMap[category] || category
}

onMounted(() => {
  loadProducts()
  loadPickupPoints()
})

const loadProducts = async () => {
  try {
    const params = {
      page: 1,
      pageSize: 100,
    }
    if (selectedCategory.value) {
      params.category = selectedCategory.value
    }
    await productStore.fetchProductList(params)
  } catch (error) {
    message.error('加载商品失败')
  }
}

const loadPickupPoints = async () => {
  loadingPickupPoints.value = true
  try {
    await productStore.fetchPickupPoints()
    pickupPointOptions.value = (productStore.pickupPoints || []).map((point) => ({
      label: point.name,
      value: point.id,
    }))
  } catch (error) {
    message.error('加载提货点失败')
  } finally {
    loadingPickupPoints.value = false
  }
}

const handleCategoryChange = async (category) => {
  selectedCategory.value = category
  await loadProducts()
}

const handleBuyProduct = (product) => {
  if (product.stock <= 0) {
    message.warning('该商品已缺货')
    return
  }
  selectedProduct.value = product
  pickupForm.pickupPointId = null
  showPickupModal.value = true
}

const confirmPickup = async () => {
  if (!pickupFormRef.value) {
    message.error('表单引用为空，无法提交')
    return false
  }

  try {
    await pickupFormRef.value.validate()

    const pickupPoint = pickupPointOptions.value.find((p) => p.value === pickupForm.pickupPointId)
    if (!pickupPoint) {
      message.error('请选择提货点')
      return false
    }

    message.success(
      `购买成功！\n商品：${selectedProduct.value.name}\n价格：￥${Number(selectedProduct.value.price).toFixed(2)}\n提货点：${pickupPoint.label}\n\n请到提货点现场付款后提货`,
      { duration: 5000 },
    )

    showPickupModal.value = false
    return true
  } catch (error) {
    console.error('确认提货失败:', error)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('确认失败')
    }
    return false
  }
}
</script>

<style scoped>
.shop-container {
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 24px;
}

.page-header h2 {
  font-size: 28px;
  color: #333;
  margin-bottom: 8px;
}

.page-header p {
  color: #666;
  font-size: 16px;
}

.product-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-tags {
  position: absolute;
  top: 8px;
  right: 8px;
}

.product-tags .n-tag {
  margin-left: 4px;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.product-description {
  color: #666;
  font-size: 14px;
  margin-bottom: 8px;
  flex: 1;
}

.product-price {
  margin-bottom: 8px;
}

.current-price {
  font-size: 18px;
  font-weight: 600;
  color: #18a058;
}

.points-price {
  font-size: 14px;
  color: #f0a020;
  margin-left: 8px;
}

.product-stats {
  margin-bottom: 16px;
  font-size: 12px;
  color: #666;
}

.in-stock {
  color: #18a058;
  font-weight: 600;
}

.out-of-stock {
  color: #d03050;
  font-weight: 600;
}

.product-actions {
  margin-top: auto;
}

.pickup-info {
  padding: 16px 0;
}

.pickup-info p {
  margin: 8px 0;
  font-size: 14px;
}

.pickup-info strong {
  color: #18a058;
}

@media (max-width: 768px) {
  .n-grid {
    grid-template-columns: repeat(1, 1fr) !important;
  }
}

@media (max-width: 1024px) {
  .n-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
}
</style>