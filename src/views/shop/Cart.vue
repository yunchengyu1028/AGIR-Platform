<template>
  <div class="cart-container">
    <n-space vertical size="large">
      <!-- 页面标题 -->
      <div class="page-header">
        <h2>🛒 购物车</h2>
        <p>您的购物车商品，点击结算完成购买</p>
      </div>

      <!-- 返回按钮 -->
      <n-button quaternary @click="$router.go(-1)">
        <template #icon>
          <n-icon><ArrowBackIcon /></n-icon>
        </template>
        返回上一页
      </n-button>

      <!-- 购物车内容 -->
      <n-spin :show="productStore.loading">
        <!-- 空购物车 -->
        <n-card v-if="productStore.cart.length === 0" class="empty-cart">
          <n-empty description="购物车为空" />
          <div class="empty-actions">
            <n-button type="primary" @click="$router.push('/shop')">
              去购物
            </n-button>
          </div>
        </n-card>

        <!-- 购物车列表 -->
        <n-card v-else class="cart-content-card">
          <n-space vertical size="large">
            <!-- 商品列表 -->
            <n-list>
              <n-list-item v-for="item in productStore.cart" :key="item.id" class="cart-item">
                <!-- 商品信息 -->
                <div class="item-info">
                  <div class="item-image">
                    <n-image 
                      :src="item.image" 
                      :alt="item.name"
                      width="80"
                      height="80"
                      object-fit="cover"
                    />
                  </div>
                  <div class="item-details">
                    <h3 class="item-name">{{ item.name }}</h3>
                    <p class="item-spec">{{ item.specification }}</p>
                    <div class="item-price">
                      <span class="current-price">￥{{ item.price.toFixed(2) }}</span>
                    </div>
                  </div>
                </div>

                <!-- 商品数量和操作 -->
                <div class="item-controls">
                  <!-- 数量调整 -->
                  <n-input-number 
                    v-model:value="item.quantity" 
                    :min="1" 
                    :max="item.stock" 
                    size="large"
                    @update:value="(value) => productStore.updateCartQuantity(item.id, value)"
                  />

                  <!-- 删除按钮 -->
                  <n-button 
                    size="large" 
                    type="error" 
                    @click="productStore.removeFromCart(item.id)"
                  >
                    <template #icon>
                      <n-icon><TrashIcon /></n-icon>
                    </template>
                    删除
                  </n-button>
                </div>

                <!-- 商品小计 -->
                <div class="item-subtotal">
                  <span class="subtotal-text">小计：</span>
                  <span class="subtotal-price">￥{{ (item.price * item.quantity).toFixed(2) }}</span>
                </div>
              </n-list-item>
            </n-list>

            <!-- 购物车操作 -->
            <div class="cart-actions">
              <div class="clear-cart">
                <n-button type="warning" @click="handleClearCart">
                  <template #icon>
                    <n-icon><Trash2Icon /></n-icon>
                  </template>
                  清空购物车
                </n-button>
              </div>
            </div>

            <n-divider />

            <!-- 订单信息 -->
            <div class="order-info">
              <div class="order-summary">
                <div class="summary-item">
                  <span class="label">商品数量：</span>
                  <span class="value">{{ productStore.cartItemCount }}件</span>
                </div>
                <div class="summary-item">
                  <span class="label">商品总价：</span>
                  <span class="value">￥{{ productStore.cartTotal.toFixed(2) }}</span>
                </div>
              </div>

              <!-- 结算按钮 -->
              <div class="checkout-button">
                <n-button 
                  type="primary" 
                  size="large" 
                  block
                  @click="handleCheckout"
                >
                  <template #icon>
                    <n-icon><CashIcon /></n-icon>
                  </template>
                  去结算
                </n-button>
              </div>
            </div>
          </n-space>
        </n-card>
      </n-spin>
    </n-space>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '@/stores/product'
import { useMessage } from 'naive-ui'
import { 
  ArrowBackOutline as ArrowBackIcon,
  TrashOutline as TrashIcon,
  TrashOutline as Trash2Icon,
  CashOutline as CashIcon
} from '@vicons/ionicons5'

const router = useRouter()
const productStore = useProductStore()
const message = useMessage()

// 加载购物车数据
onMounted(async () => {
  await productStore.fetchCartList()
})

// 清空购物车
const handleClearCart = async () => {
  const success = await productStore.clearCart()
  if (success) {
    message.success('购物车已清空')
  } else {
    message.error('清空购物车失败')
  }
}

// 结算
const handleCheckout = async () => {
  if (productStore.cart.length === 0) {
    message.warning('购物车为空，无法结算')
    return
  }
  
  // 这里可以跳转到结算页面
  message.info('结算功能开发中，敬请期待')
}
</script>

<style scoped>
.cart-container {
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 24px;
}

.page-header h2 {
  font-size: 24px;
  color: #333;
  margin-bottom: 8px;
}

.page-header p {
  color: #666;
  font-size: 14px;
}

.empty-cart {
  text-align: center;
  padding: 40px 0;
}

.empty-actions {
  margin-top: 24px;
  display: flex;
  justify-content: center;
}

.cart-content-card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
}

.item-info {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
}

.item-image {
  border-radius: 8px;
  overflow: hidden;
}

.item-details {
  flex: 1;
}

.item-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.item-spec {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.item-price {
  font-size: 16px;
  color: #18a058;
  font-weight: 600;
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-right: 32px;
}

.item-subtotal {
  text-align: right;
}

.subtotal-text {
  font-size: 14px;
  color: #666;
  margin-right: 8px;
}

.subtotal-price {
  font-size: 18px;
  color: #18a058;
  font-weight: 600;
}

.cart-actions {
  text-align: right;
}

.order-info {
  margin-top: 16px;
}

.order-summary {
  background-color: #f9fafb;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.summary-item:last-child {
  margin-bottom: 0;
  font-weight: 600;
  color: #333;
  font-size: 16px;
}

.label {
  color: #666;
  font-size: 14px;
}

.value {
  color: #333;
  font-size: 14px;
}

.summary-item:last-child .value {
  color: #18a058;
  font-size: 18px;
}

.checkout-button {
  margin-top: 16px;
}

@media (max-width: 768px) {
  .cart-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .item-controls {
    margin-right: 0;
    width: 100%;
    justify-content: space-between;
  }
  
  .item-subtotal {
    width: 100%;
    text-align: right;
  }
}
</style>