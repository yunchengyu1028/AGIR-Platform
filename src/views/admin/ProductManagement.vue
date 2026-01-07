<template>
  <div class="product-management">
    <h1>商品管理</h1>
    <div class="product-actions">
      <n-button type="primary" @click="handleAddProduct">添加商品</n-button>
      <n-input
        v-model:value="searchKeyword"
        placeholder="搜索商品"
        style="width: 300px; margin-left: 20px"
        @keyup.enter="handleSearch"
      >
        <template #icon>
          <n-icon>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </n-icon>
        </template>
      </n-input>
      <n-button type="info" style="margin-left: 10px" @click="handleSearch">搜索</n-button>
      <n-button type="default" style="margin-left: 10px" @click="resetSearch">重置</n-button>
    </div>
    <div class="product-table">
      <n-data-table
        :columns="columns"
        :data="products"
        :pagination="pagination"
        :remote="true"
        :loading="loading"
        :row-key="(row) => row.id"
        @update:page="handlePageChange"
        @update:page-size="handlePageSizeChange"
      >
        <template #empty>
          <div style="padding: 40px; text-align: center">
            <n-empty description="暂无商品数据" />
          </div>
        </template>
      </n-data-table>
    </div>

    <!-- 添加/编辑商品对话框 -->
    <n-modal
      v-model:show="productModalVisible"
      :title="isEditMode ? '编辑商品' : '添加商品'"
      preset="dialog"
      :close-on-esc="false"
      :close-on-click-modal="false"
      @positive-click="handleProductSubmit"
      @negative-click="productModalVisible = false"
      positive-text="保存"
      negative-text="取消"
    >
      <n-form ref="productFormRef" :model="productForm" :rules="productFormRules" label-width="100px">
        <n-form-item label="商品名称" path="name">
          <n-input v-model:value="productForm.name" placeholder="请输入商品名称" />
        </n-form-item>
        <n-form-item label="商品分类" path="category">
          <n-select
            v-model:value="productForm.category"
            placeholder="请选择商品分类"
            :options="categoryOptions"
          />
        </n-form-item>
        <n-form-item label="商品描述" path="description">
          <n-input
            v-model:value="productForm.description"
            type="textarea"
            placeholder="请输入商品描述"
            :rows="3"
          />
        </n-form-item>
        <n-form-item label="价格" path="price">
          <n-input-number
            v-model:value="productForm.price"
            placeholder="请输入价格"
            :min="0"
            :precision="2"
            :show-button="false"
            clearable
          />
        </n-form-item>
        <n-form-item label="积分价格" path="pointsPrice">
          <n-input-number
            v-model:value="productForm.pointsPrice"
            placeholder="请输入积分价格"
            :min="0"
            :show-button="false"
            clearable
          />
        </n-form-item>
        <n-form-item label="库存" path="stock">
          <n-input-number
            v-model:value="productForm.stock"
            placeholder="请输入库存"
            :min="0"
            :show-button="false"
            clearable
          />
        </n-form-item>
        <n-form-item label="排序" path="sortOrder">
          <n-input-number v-model:value="productForm.sortOrder" placeholder="请输入排序" :min="0" />
        </n-form-item>
        <n-form-item label="状态" path="status">
          <n-switch v-model:value="productForm.status" :checked-value="1" :unchecked-value="0">
            <template #checked>上架</template>
            <template #unchecked>下架</template>
          </n-switch>
        </n-form-item>
      </n-form>
    </n-modal>

    <!-- 删除商品确认对话框 -->
    <n-modal
      v-model:show="deleteModalVisible"
      title="删除确认"
      preset="dialog"
      type="warning"
      :close-on-esc="false"
      :close-on-click-modal="false"
      @positive-click="confirmDelete"
      @negative-click="cancelDelete"
      positive-text="确定删除"
      negative-text="取消"
    >
      <p>
        确定要删除商品 <strong>{{ deleteTargetProduct?.name }}</strong> 吗？
      </p>
      <p style="color: #ff4d4f; margin-top: 8px">删除后将无法恢复！</p>
    </n-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, h } from 'vue'
import { useMessage, NButton } from 'naive-ui'
import api from '@/api/index.js'

const products = ref([])
const loading = ref(false)
const searchKeyword = ref('')
const message = useMessage()

const categoryOptions = ref([
  { label: '农药', value: 'PESTICIDE' },
  { label: '肥料', value: 'FERTILIZER' },
  { label: '工具', value: 'TOOL' },
  { label: '种子', value: 'SEED' },
])

const pickupPointOptions = ref([])

const pagination = ref({
  page: 1,
  pageSize: 10,
  pageCount: 0,
  showSizePicker: true,
  pageSizeOptions: [10, 20, 50, 100],
  showQuickJumper: true,
})

const productModalVisible = ref(false)
const productFormRef = ref(null)
const isEditMode = ref(false)
const productForm = reactive({
  id: null,
  name: '',
  category: null,
  description: '',
  price: null,
  pointsPrice: 0,
  stock: null,
  sortOrder: 0,
  status: 1,
})

const productFormRules = reactive({
  name: [
    { required: true, message: '请输入商品名称', trigger: 'blur' },
    { min: 2, max: 100, message: '商品名称长度在 2 到 100 个字符', trigger: 'blur' },
  ],
  category: [{ required: true, message: '请选择商品分类', trigger: 'change' }],
  price: [
    {
      required: true,
      validator: (rule, value) => {
        if (value === null || value === undefined || value === '') {
          return new Error('请输入价格')
        }
        if (value < 0) {
          return new Error('价格不能小于0')
        }
        return true
      },
      trigger: ['blur', 'change'],
    },
  ],
  stock: [
    {
      required: true,
      validator: (rule, value) => {
        if (value === null || value === undefined || value === '') {
          return new Error('请输入库存')
        }
        if (value < 0) {
          return new Error('库存不能小于0')
        }
        return true
      },
      trigger: ['blur', 'change'],
    },
  ],
})

const deleteModalVisible = ref(false)
const deleteTargetProduct = ref(null)

const columns = ref([
  { title: '商品ID', key: 'id', width: 80 },
  { title: '商品名称', key: 'name', width: 200 },
  {
    title: '分类',
    key: 'category',
    width: 120,
    render: (row) => {
      const categoryMap = { PESTICIDE: '农药', FERTILIZER: '肥料', TOOL: '工具', SEED: '种子' }
      return categoryMap[row.category] || row.category
    },
  },
  {
    title: '价格',
    key: 'price',
    width: 100,
    render: (row) => `¥${row.price}`,
  },
  { title: '库存', key: 'stock', width: 100 },
  { title: '销量', key: 'sales', width: 100 },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row) => (row.status === 1 ? '上架' : '下架'),
  },
  { title: '创建时间', key: 'createTime', width: 200 },
  {
    title: '操作',
    key: 'operation',
    width: 180,
    render: (row) => {
      return h('div', { class: 'table-actions' }, [
        h(
          NButton,
          {
            size: 'small',
            type: 'primary',
            onClick: () => handleEditProduct(row),
            style: { marginRight: '8px' },
          },
          '编辑',
        ),
        h(
          NButton,
          {
            size: 'small',
            type: 'error',
            onClick: () => handleDeleteProduct(row),
            style: { marginRight: '8px' },
          },
          '删除',
        ),
        h(
          NButton,
          {
            size: 'small',
            type: 'info',
            onClick: () => handleToggleStatus(row),
          },
          row.status === 1 ? '下架' : '上架',
        ),
      ])
    },
  },
])

onMounted(() => {
  fetchProducts()
  fetchPickupPoints()
})

const fetchProducts = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
      keyword: searchKeyword.value,
    }
    const res = await api.get('/products', { params })
    const list = res.data.list || []
    const total = res.data.total || 0
    products.value = list
    pagination.value.pageCount = Math.ceil(total / pagination.value.pageSize)
  } catch (error) {
    if (error.code === 'BACKEND_UNAVAILABLE') {
      message.error('后端服务不可用，请检查服务器状态')
    } else {
      message.error('获取商品列表失败: ' + (error.message || '未知错误'))
    }

    products.value = []
    pagination.value.total = 0
    pagination.value.pageCount = 0
  } finally {
    loading.value = false
  }
}

const fetchPickupPoints = async () => {
  try {
    const response = await api.get('/products/pickup-points')
    if (response && response.code === 200 && Array.isArray(response.data)) {
      pickupPointOptions.value = response.data.map((point) => ({
        label: point.name,
        value: point.id,
      }))
    }
  } catch (error) {
    console.error('获取提货点列表失败:', error)
  }
}

const handlePageChange = (page) => {
  pagination.value.page = page
  fetchProducts()
}

const handlePageSizeChange = (pageSize) => {
  pagination.value.pageSize = pageSize
  pagination.value.page = 1
  fetchProducts()
}

const handleSearch = () => {
  pagination.value.page = 1
  fetchProducts()
}

const resetSearch = () => {
  searchKeyword.value = ''
  pagination.value.page = 1
  fetchProducts()
}

const handleAddProduct = () => {
  isEditMode.value = false
  Object.assign(productForm, {
    id: null,
    name: '',
    category: null,
    description: '',
    price: null,
    pointsPrice: 0,
    stock: null,
    sortOrder: 0,
    status: 1,
  })
  productModalVisible.value = true
}

const handleEditProduct = (row) => {
  isEditMode.value = true
  Object.assign(productForm, {
    id: row.id,
    name: row.name,
    category: row.category,
    description: row.description || '',
    price: row.price,
    pointsPrice: row.pointsPrice || 0,
    stock: row.stock,
    sortOrder: row.sortOrder || 0,
    status: row.status,
  })
  productModalVisible.value = true
}

const handleProductSubmit = async () => {
  if (!productFormRef.value) {
    message.error('表单引用为空，无法提交')
    return false
  }

  try {
    console.log('开始验证表单，当前表单数据:', JSON.parse(JSON.stringify(productForm)))
    await productFormRef.value.validate()
    console.log('表单验证通过')

    const submitData = {
      name: productForm.name,
      category: productForm.category,
      description: productForm.description || null,
      price: Number(productForm.price),
      pointsPrice: Number(productForm.pointsPrice) || 0,
      stock: Number(productForm.stock),
      sortOrder: Number(productForm.sortOrder) || 0,
      status: Number(productForm.status),
    }

    console.log('提交商品数据:', submitData)

    if (isEditMode.value) {
      await api.put(`/products/${productForm.id}`, submitData)
      message.success('更新商品成功')
    } else {
      await api.post('/products', submitData)
      message.success('添加商品成功')
    }

    fetchProducts()
    return true
  } catch (error) {
    console.error('提交商品失败:', error)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error(isEditMode.value ? '更新商品失败' : '添加商品失败')
    }
    return false
  }
}

const handleDeleteProduct = (row) => {
  deleteTargetProduct.value = row
  deleteModalVisible.value = true
}

const confirmDelete = async () => {
  if (!deleteTargetProduct.value) return

  try {
    await api.delete(`/products/${deleteTargetProduct.value.id}`)
    message.success('删除商品成功')
    deleteModalVisible.value = false
    deleteTargetProduct.value = null
    fetchProducts()
  } catch (error) {
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('删除商品失败')
    }
  }
}

const cancelDelete = () => {
  deleteModalVisible.value = false
  deleteTargetProduct.value = null
}

const handleToggleStatus = async (row) => {
  const newStatus = row.status === 1 ? 0 : 1
  const statusText = newStatus === 1 ? '上架' : '下架'

  try {
    await api.put(`/products/${row.id}/status`, {}, { params: { status: newStatus } })
    message.success(`${statusText}商品成功`)
    fetchProducts()
  } catch (error) {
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