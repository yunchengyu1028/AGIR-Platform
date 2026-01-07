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
      preset="card"
      style="width: 800px"
    >
      <div class="pickup-info">
        <p>您选择了商品：<strong>{{ selectedProduct?.name }}</strong></p>
        <p>价格：<strong>￥{{ (Number(selectedProduct?.price) || 0).toFixed(2) }}</strong></p>
      </div>
      <n-divider />

      <div class="map-container">
        <div class="map-wrapper">
          <iframe
            :src="mapUrl"
            class="amap-iframe"
            frameborder="0"
            scrolling="no"
          ></iframe>
        </div>
        <div class="map-instructions">
          <h4>操作说明：</h4>
          <ol>
            <li>在地图上点击任意位置选择提货点</li>
            <li>点击后会显示该位置的地址信息</li>
            <li>选择提货日期</li>
            <li>确认无误后点击"确认选择"</li>
          </ol>
          <div v-if="selectedLocation" class="selected-location-info">
            <n-divider />
            <p><strong>已选择位置：</strong></p>
            <p>经度：{{ selectedLocation.lng }}</p>
            <p>纬度：{{ selectedLocation.lat }}</p>
            <p>地址：{{ selectedLocation.address || '待获取' }}</p>
            <n-divider />
            <p><strong>选择提货日期：</strong></p>
            <n-date-picker
              v-model:value="pickupDate"
              type="date"
              placeholder="请选择提货日期"
              :disabled-date="isDateDisabled"
              style="width: 100%"
            />
          </div>
        </div>
      </div>

      <template #footer>
        <div class="modal-footer">
          <n-button @click="showPickupModal = false">取消</n-button>
          <n-button
            type="primary"
            :disabled="!selectedLocation"
            @click="confirmPickup"
          >
            确认选择
          </n-button>
        </div>
      </template>
    </n-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, computed } from 'vue'
import { useProductStore } from '@/stores/product'
import { useUserStore } from '@/stores/user'
import { useMessage } from 'naive-ui'
import { productApi } from '@/api/product'

const productStore = useProductStore()
const userStore = useUserStore()
const message = useMessage()

const selectedCategory = ref(null)
const showPickupModal = ref(false)
const selectedProduct = ref(null)
const selectedLocation = ref(null)
const pickupDate = ref(null)
const mapIframe = ref(null)

const categoryMap = {
  PESTICIDE: '农药',
  FERTILIZER: '肥料',
  TOOL: '工具',
  SEED: '种子',
}

const getCategoryLabel = (category) => {
  return categoryMap[category] || category
}

const mapUrl = computed(() => {
  return `/map.html`
})

onMounted(() => {
  loadProducts()
  window.addEventListener('message', handleMapMessage)
})

onUnmounted(() => {
  window.removeEventListener('message', handleMapMessage)
})

const handleMapMessage = (event) => {
  if (event.data && event.data.type === 'mapClick') {
    const { lng, lat, name, address } = event.data
    handleMapClick(lng, lat, name, address)
  }
}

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
  selectedLocation.value = null
  pickupDate.value = null
  showPickupModal.value = true
}

const handleMapClick = (lng, lat, name, address) => {
  selectedLocation.value = {
    lng: lng.toFixed(6),
    lat: lat.toFixed(6),
    address: address || name || '未知地址',
  }
}

const isDateDisabled = (current) => {
  if (!current) return true

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const currentDate = new Date(current)
  currentDate.setHours(0, 0, 0, 0)

  return currentDate.getTime() < today.getTime()
}

const confirmPickup = async () => {
  console.log('confirmPickup 被调用')
  console.log('selectedLocation:', selectedLocation.value)
  console.log('pickupDate:', pickupDate.value)
  console.log('userStore.user:', userStore.user)
  console.log('userStore.user?.id:', userStore.user?.id)

  if (!selectedLocation.value) {
    message.error('请在地图上选择提货点位置')
    return false
  }

  if (!pickupDate.value) {
    message.error('请选择提货日期')
    return false
  }

  if (!userStore.user?.id) {
    console.log('用户未登录，userStore.user:', userStore.user)
    message.error('请先登录')
    return false
  }

  try {
    console.log('开始创建订单')
    console.log('pickupDate.value:', pickupDate.value)
    console.log('pickupDate.value 类型:', typeof pickupDate.value)
    console.log('pickupDate.value 是否为 Date:', pickupDate.value instanceof Date)

    let pickupTime = pickupDate.value
    if (typeof pickupDate.value === 'number') {
      console.log('pickupDate 是时间戳，转换为 Date')
      pickupTime = new Date(pickupDate.value)
    }

    const dateStr = pickupTime instanceof Date
      ? pickupTime.toLocaleDateString('zh-CN', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        })
      : new Date(pickupTime).toLocaleDateString('zh-CN', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        })

    console.log('格式化后的日期:', dateStr)
    console.log('pickupTime:', pickupTime)

    const orderData = {
      user: {
        id: userStore.user.id,
      },
      totalAmount: selectedProduct.value.price,
      pickupTime: pickupTime,
      pickupAddress: selectedLocation.value.address,
      longitude: Number(selectedLocation.value.lng),
      latitude: Number(selectedLocation.value.lat),
      productId: selectedProduct.value.id,
      productName: selectedProduct.value.name,
      productPrice: selectedProduct.value.price,
      productQuantity: 1,
      productSubtotal: selectedProduct.value.price,
    }

    const res = await productApi.createOrder(orderData)

    message.success(
      `订单创建成功！\n订单号：${res.data.orderNo || '待生成'}\n商品：${selectedProduct.value.name}\n价格：￥${Number(selectedProduct.value.price).toFixed(2)}\n提货点：${selectedLocation.value.address}\n提货日期：${dateStr}\n\n请到提货点现场付款后提货`,
      { duration: 5000 },
    )

    showPickupModal.value = false
    return true
  } catch (error) {
    console.error('创建订单失败:', error)
    message.error('创建订单失败：' + (error.message || '未知错误'))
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

.map-container {
  display: flex;
  gap: 16px;
}

.map-wrapper {
  flex: 1;
  min-height: 400px;
}

.amap-iframe {
  width: 100%;
  height: 100%;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.map-instructions {
  flex: 1;
  max-width: 300px;
}

.map-instructions h4 {
  margin: 0 0 12px 0;
  font-size: 16px;
  color: #333;
}

.map-instructions ol {
  margin: 0;
  padding-left: 20px;
  color: #666;
  line-height: 1.6;
}

.map-instructions li {
  margin: 8px 0;
}

.selected-location-info {
  background: #f0f9ff;
  padding: 16px;
  border-radius: 8px;
  margin-top: 16px;
}

.selected-location-info p {
  margin: 4px 0;
  font-size: 14px;
}

.selected-location-info .n-date-picker {
  margin-top: 12px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
}

@media (max-width: 768px) {
  .n-grid {
    grid-template-columns: repeat(1, 1fr) !important;
  }
  .map-container {
    flex-direction: column;
  }
  .map-instructions {
    max-width: 100%;
  }
}

@media (max-width: 1024px) {
  .n-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
}
</style>