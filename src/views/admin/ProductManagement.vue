<template>
  <div class="product-management">
    <h1>商品管理</h1>
    <div class="product-actions">
      <n-button type="primary" @click="handleAddProduct">添加商品</n-button>
      <n-input placeholder="搜索商品" style="width: 300px; margin-left: 20px;"></n-input>
    </div>
    <div class="product-table">
      <n-table
        :columns="columns"
        :data="products"
        :pagination="pagination"
        bordered
        :loading="loading"
      >
        <template #body-cell-operation="{ row }">
          <div class="table-actions">
            <n-button size="small" type="primary" @click="handleEditProduct(row)">编辑</n-button>
            <n-button size="small" type="danger" style="margin-left: 8px;" @click="handleDeleteProduct(row)">删除</n-button>
            <n-button
              size="small"
              type="info"
              style="margin-left: 8px;"
              @click="handleToggleStatus(row)"
            >
              {{ row.status === 1 ? '下架' : '上架' }}
            </n-button>
          </div>
        </template>
        <template #empty>
          <div style="padding: 40px;">
            <n-empty description="暂无商品数据" />
          </div>
        </template>
      </n-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useMessage } from 'naive-ui'
import api from '@/api/index.js'

// 商品管理组件
const products = ref([])
const loading = ref(false)
const message = useMessage()

const columns = ref([
  { title: '商品ID', key: 'id', width: 80 },
  { title: '商品名称', key: 'name', width: 200 },
  { title: '分类', key: 'category', width: 120, render: (row) => {
    const categoryMap = { 'PESTICIDE': '农药', 'FERTILIZER': '肥料', 'TOOL': '工具', 'SEED': '种子' }
    return categoryMap[row.category] || row.category
  }},
  { title: '价格', key: 'price', width: 100, render: (row) => `¥${row.price}` },
  { title: '库存', key: 'stock', width: 100 },
  { title: '销量', key: 'sales', width: 100 },
  { title: '状态', key: 'status', width: 100, render: (row) => {
    return row.status === 1 ? '上架' : '下架'
  }},
  { title: '创建时间', key: 'createTime', width: 200 },
  { title: '操作', key: 'operation', width: 150 }
])
const pagination = ref({
  pageSize: 10,
  showSizePicker: true,
  pageSizeOptions: ['10', '20', '50', '100'],
  page: 1,
  total: 0
})

// 页面加载时获取商品列表
onMounted(() => {
  console.log('ProductManagement component mounted') // 调试日志
  fetchProducts()
})

// 获取商品列表
const fetchProducts = async () => {
  loading.value = true
  try {
    const response = await api.get('/products')
    console.log('商品列表完整响应:', response)
    console.log('商品数据类型:', typeof response)

    // 处理响应数据 - 后端返回标准Result格式 {code: 200, data: [...]}
    let productData = null

    if (response && response.code === 200 && Array.isArray(response.data)) {
      // 标准Result格式: {code: 200, data: [...]}
      productData = response.data
    } else if (Array.isArray(response)) {
      // 兼容直接返回数组的情况
      productData = response
    } else if (response && response.data && Array.isArray(response.data)) {
      // 其他可能的格式
      productData = response.data
    } else {
      console.log('无法识别的商品响应格式:', response)
      throw new Error('响应格式不正确')
    }

    if (productData && Array.isArray(productData)) {
      products.value = productData
      pagination.value.total = productData.length || 0
      console.log('设置后的products.value:', products.value)
      message.success(`获取商品列表成功，共 ${productData.length} 条数据`)
    } else {
      console.log('商品数据不是数组或为空:', productData)
      products.value = []
      pagination.value.total = 0
      message.warning('获取到的商品数据格式不正确')
    }
  } catch (error) {
    console.error('获取商品列表失败:', error)
    console.error('错误详情:', error.message, error.code)

    // 如果是后端不可用，提示用户
    if (error.code === 'BACKEND_UNAVAILABLE') {
      message.error('后端服务不可用，请检查服务器状态')
    } else if (error.message === '响应格式不正确') {
      message.error('数据格式异常，请检查后端接口')
    } else {
      message.error('获取商品列表失败: ' + (error.message || '未知错误'))
    }

    products.value = []
    pagination.value.total = 0
  } finally {
    loading.value = false
  }
}

// 处理添加商品
const handleAddProduct = () => {
  message.info('添加商品功能开发中...')
}

// 处理编辑商品
const handleEditProduct = (row) => {
  message.info(`编辑商品: ${row.name}`)
}

// 处理删除商品
const handleDeleteProduct = async (row) => {
  try {
    const result = await message.warning(
      `确定要删除商品 ${row.name} 吗？删除后无法恢复。`,
      { showIcon: true, type: 'warning', duration: 0, closable: true, positiveText: '确定', negativeText: '取消' }
    )

    if (result === 'positive') {
      const response = await api.delete(`/products/${row.id}`)
      message.success('删除商品成功')
      fetchProducts() // 刷新列表
    }
  } catch (error) {
    console.error('删除商品失败:', error)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('删除商品失败')
    }
  }
}

// 处理切换商品状态
const handleToggleStatus = async (row) => {
  const newStatus = row.status === 1 ? 0 : 1
  const statusText = newStatus === 1 ? '上架' : '下架'

  try {
    const response = await api.put(`/products/${row.id}/status`, {}, {
      params: { status: newStatus }
    })
    message.success(`${statusText}商品成功`)

    // 刷新列表
    fetchProducts()
  } catch (error) {
    console.error(`${statusText}商品失败:`, error)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error(`${statusText}商品失败`)
    }
  }
}
</script>

<style scoped>
.product-management {
  padding: 20px;
}

.product-actions {
  display: flex;
  align-items: center;
  margin: 20px 0;
}

.product-table {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.table-actions {
  display: flex;
}
</style>