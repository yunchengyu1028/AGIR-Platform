<template>
  <div class="product-detail-container">
    <n-space vertical size="large">
      <!-- 页面标题 -->
      <div class="page-header">
        <h2>📦 商品详情</h2>
      </div>

      <!-- 返回按钮 -->
      <n-button quaternary @click="$router.go(-1)">
        <template #icon>
          <n-icon><ArrowBackIcon /></n-icon>
        </template>
        返回商品列表
      </n-button>

      <!-- 商品详情 -->
      <n-spin :show="loading">
        <n-card v-if="product" class="product-detail-card">
          <n-row :gutter="16">
            <!-- 商品图片 -->
            <n-col :span="8">
              <div class="product-image">
                <n-image 
                  :src="product.image" 
                  :alt="product.name"
                  width="100%"
                  height="400"
                  object-fit="cover"
                />
              </div>
            </n-col>

            <!-- 商品信息 -->
            <n-col :span="16">
              <div class="product-info">
                <h1 class="product-name">{{ product.name }}</h1>
                
                <!-- 商品标签 -->
                <div class="product-tags">
                  <n-tag 
                    v-for="tag in product.tags" 
                    :key="tag" 
                    size="small" 
                    type="success"
                  >
                    {{ tag }}
                  </n-tag>
                </div>

                <!-- 商品价格 -->
                <div class="product-price">
                  <span class="current-price">￥{{ product.price.toFixed(2) }}</span>
                  <span v-if="product.originalPrice > product.price" class="original-price">
                    ￥{{ product.originalPrice.toFixed(2) }}
                  </span>
                </div>

                <!-- 商品销量和评分 -->
                <div class="product-stats">
                  <n-rate :value="product.rating" readonly size="small" />
                  <span class="rating-text">{{ product.rating }}分</span>
                  <span class="sales-text">销量: {{ product.sales }}</span>
                  <span class="stock-text" :class="{ 'stock-low': product.stock < 10 }">
                    库存: {{ product.stock }}件
                  </span>
                </div>

                <n-divider />

                <!-- 商品规格 -->
                <div class="product-spec">
                  <h3>📋 商品规格</h3>
                  <n-descriptions>
                    <n-descriptions-item label="商品分类">{{ getCategoryName(product.category) }}</n-descriptions-item>
                    <n-descriptions-item label="规格">{{ product.specification }}</n-descriptions-item>
                    <n-descriptions-item label="生产厂家">{{ product.manufacturer }}</n-descriptions-item>
                  </n-descriptions>
                </div>

                <n-divider />

                <!-- 商品描述 -->
                <div class="product-description">
                  <h3>📄 商品描述</h3>
                  <p>{{ product.description }}</p>
                </div>

                <n-divider />

                <!-- 购买区域 -->
                <div class="buy-area">
                  <div class="quantity-selector">
                    <span class="label">购买数量</span>
                    <n-input-number 
                      v-model:value="quantity" 
                      :min="1" 
                      :max="product.stock" 
                      size="large"
                    />
                  </div>

                  <div class="action-buttons">
                    <n-button 
                      type="primary" 
                      size="large" 
                      block 
                      @click="handleAddToCart"
                      :disabled="product.stock <= 0"
                    >
                      <template #icon>
                        <n-icon><CartIcon /></n-icon>
                      </template>
                      {{ product.stock > 0 ? '加入购物车' : '缺货' }}
                    </n-button>

                    <n-button 
                      type="success" 
                      size="large" 
                      block 
                      @click="handleBuyNow"
                      :disabled="product.stock <= 0"
                    >
                      <template #icon>
                        <n-icon><CashIcon /></n-icon>
                      </template>
                      {{ product.stock > 0 ? '立即购买' : '缺货' }}
                    </n-button>
                  </div>
                </div>
              </div>
            </n-col>
          </n-row>
        </n-card>

        <!-- 商品不存在 -->
        <n-empty v-else description="商品不存在或已下架" />
      </n-spin>
    </n-space>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/product'
import { useMessage } from 'naive-ui'
import { 
  ArrowBackOutline as ArrowBackIcon,
  CartOutline as CartIcon,
  CashOutline as CashIcon
} from '@vicons/ionicons5'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const message = useMessage()

const loading = ref(true)
const product = ref(null)
const quantity = ref(1)

// 获取商品ID
const productId = computed(() => route.params.id)

// 分类名称映射
const getCategoryName = (category) => {
  const categoryMap = {
    'PESTICIDE': '农药',
    'FERTILIZER': '肥料',
    'TOOL': '工具',
    'SEED': '种子'
  }
  return categoryMap[category] || category
}

// 加载商品详情
const loadProductDetail = async () => {
  loading.value = true
  try {
    const res = await productStore.fetchProductDetail(productId.value)
    product.value = res
  } catch (error) {
    message.error('加载商品详情失败')
    product.value = null
  } finally {
    loading.value = false
  }
}

// 加入购物车
const handleAddToCart = async () => {
  if (!product.value) return
  
  const success = await productStore.addToCart(product.value, quantity.value)
  if (success) {
    message.success('商品已加入购物车')
  } else {
    message.error('加入购物车失败')
  }
}

// 立即购买
const handleBuyNow = async () => {
  if (!product.value) return
  
  // 先添加到购物车，然后跳转到购物车页面
  const success = await productStore.addToCart(product.value, quantity.value)
  if (success) {
    message.success('商品已加入购物车，正在跳转到结算页面')
    // 这里可以跳转到购物车或结算页面
    router.push('/cart')
  } else {
    message.error('操作失败')
  }
}

onMounted(() => {
  loadProductDetail()
})
</script>

<style scoped>
.product-detail-container {
  max-width: 1200px;
  margin: 0 auto;
}

.page-header h2 {
  font-size: 24px;
  color: #333;
}

.product-detail-card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-image {
  border-radius: 8px;
  overflow: hidden;
}

.product-name {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.product-tags {
  margin-bottom: 16px;
}

.product-tags .n-tag {
  margin-right: 8px;
}

.product-price {
  margin-bottom: 16px;
}

.current-price {
  font-size: 28px;
  font-weight: 600;
  color: #18a058;
  margin-right: 16px;
}

.original-price {
  font-size: 18px;
  color: #999;
  text-decoration: line-through;
}

.product-stats {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
  font-size: 14px;
  color: #666;
}

.rating-text {
  font-weight: 600;
  color: #f59e0b;
}

.sales-text {
}

.stock-text {
  font-weight: 600;
}

.stock-low {
  color: #ef4444;
}

.product-spec {
  margin-bottom: 16px;
}

.product-spec h3 {
  font-size: 18px;
  margin-bottom: 16px;
}

.product-description {
  margin-bottom: 16px;
}

.product-description h3 {
  font-size: 18px;
  margin-bottom: 16px;
}

.product-description p {
  color: #666;
  line-height: 1.6;
}

.buy-area {
  margin-top: 32px;
}

.quantity-selector {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.quantity-selector .label {
  font-size: 16px;
  font-weight: 600;
}

.action-buttons {
  display: flex;
  gap: 16px;
}

.action-buttons .n-button {
  flex: 1;
}

@media (max-width: 768px) {
  .n-row {
    flex-direction: column;
  }
  
  .action-buttons {
    flex-direction: column;
  }
}
</style>