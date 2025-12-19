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
        </n-space>
      </n-card>

      <!-- 商品列表 -->
      <n-spin :show="productStore.loading">
        <n-grid :cols="3" :x-gap="16" :y-gap="16" responsive="screen">
          <n-gi v-for="product in productStore.products" :key="product.id">
            <n-card hoverable class="product-card">
              <div class="product-image">
                <n-image 
                  :src="product.image" 
                  :alt="product.name"
                  width="100%"
                  height="200"
                  object-fit="cover"
                />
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
              </div>
              
              <div class="product-info">
                <h3 class="product-name">{{ product.name }}</h3>
                <p class="product-description">{{ product.description }}</p>
                <p class="product-spec">规格：{{ product.specification }}</p>
                
                <div class="product-price">
                  <span class="current-price">￥{{ (Number(product.price) || 0).toFixed(2) }}</span>
                  <span v-if="(Number(product.originalPrice) || 0) > (Number(product.price) || 0)" class="original-price">
                    ￥{{ (Number(product.originalPrice) || 0).toFixed(2) }}
                  </span>
                </div>
                
                <div class="product-stats">
                  <n-space>
                    <span>销量: {{ product.sales }}</span>
                    <n-rate :value="product.rating" readonly size="small" />
                    <span>{{ product.rating }}</span>
                  </n-space>
                </div>
                
                <div class="product-actions">
                  <n-button 
                    type="primary" 
                    block 
                    @click="handleAddToCart(product)"
                    :disabled="product.stock <= 0"
                  >
                    {{ product.stock > 0 ? '加入购物车' : '缺货' }}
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

    <!-- 购物车悬浮按钮 -->
      <n-back-top :right="80" :bottom="80">
        <n-badge :value="productStore.cartItemCount" :max="99">
          <n-button circle size="large" type="primary" @click="showCart = true">
            <template #icon>
              <n-icon><CartIcon /></n-icon>
            </template>
          </n-button>
        </n-badge>
      </n-back-top>

    <!-- 购物车抽屉 -->
    <n-drawer v-model:show="showCart" width="400" placement="right">
      <n-drawer-content title="购物车" closable>
        <div v-if="productStore.cart.length === 0" class="empty-cart">
          <n-empty description="购物车为空" />
        </div>
        
        <div v-else>
          <n-list>
            <n-list-item v-for="item in productStore.cart" :key="item.id">
              <div class="cart-item">
                <div class="cart-item-info">
                  <h4>{{ item.name }}</h4>
                  <p class="cart-item-price">￥{{ item.price.toFixed(2) }}</p>
                </div>
                <div class="cart-item-controls">
                  <n-input-number 
                    v-model:value="item.quantity" 
                    :min="1" 
                    size="small"
                    @update:value="(value) => productStore.updateCartQuantity(item.id, value)"
                  />
                  <n-button 
                    size="small" 
                    type="error" 
                    @click="productStore.removeFromCart(item.id)"
                  >
                    删除
                  </n-button>
                </div>
              </div>
            </n-list-item>
          </n-list>
          
          <n-divider />
          
          <div class="cart-total">
            <h3>总计：￥{{ productStore.cartTotal.toFixed(2) }}</h3>
            <n-button type="primary" block size="large" @click="handleCheckout">
              去结算
            </n-button>
          </div>
        </div>
      </n-drawer-content>
    </n-drawer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useProductStore } from '@/stores/product'
import { useMessage } from 'naive-ui'
import { CartOutline as CartIcon } from '@vicons/ionicons5'

const productStore = useProductStore()
const message = useMessage()

const selectedCategory = ref(null)
const showCart = ref(false)

onMounted(() => {
  loadProducts()
})

const loadProducts = async () => {
  try {
    await productStore.fetchProductList(selectedCategory.value)
  } catch (error) {
    message.error('加载商品失败')
  }
}

const handleCategoryChange = async (category) => {
  selectedCategory.value = category
  await loadProducts()
}

const handleAddToCart = (product) => {
  productStore.addToCart(product, 1)
  message.success(`${product.name} 已加入购物车`)
}

const handleCheckout = () => {
  showCart.value = false
  message.info('结算功能开发中，敬请期待')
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

.product-image {
  position: relative;
  margin-bottom: 16px;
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

.product-spec {
  color: #999;
  font-size: 12px;
  margin-bottom: 12px;
}

.product-price {
  margin-bottom: 8px;
}

.current-price {
  font-size: 18px;
  font-weight: 600;
  color: #18a058;
}

.original-price {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
  margin-left: 8px;
}

.product-stats {
  margin-bottom: 16px;
  font-size: 12px;
  color: #666;
}

.product-actions {
  margin-top: auto;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.cart-item-info h4 {
  margin: 0 0 4px 0;
  font-size: 14px;
}

.cart-item-price {
  color: #18a058;
  font-weight: 600;
  margin: 0;
}

.cart-item-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cart-total {
  text-align: center;
  padding: 16px 0;
}

.cart-total h3 {
  color: #18a058;
  margin-bottom: 16px;
}

.empty-cart {
  text-align: center;
  padding: 40px 0;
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