<template>
  <div class="order-management">
    <h1>订单管理</h1>
    <div class="order-actions">
      <n-input v-model:value="searchKeyword" placeholder="搜索订单号或商品名称" style="width: 300px;" @keyup.enter="handleSearch"></n-input>
      <n-select
        v-model:value="statusFilter"
        placeholder="订单状态"
        style="width: 150px; margin-left: 10px;"
        clearable
        @update:value="handleSearch"
      >
        <n-option value="PENDING" label="待付款" />
        <n-option value="PAID" label="已付款" />
        <n-option value="PICKUP" label="待提货" />
        <n-option value="COMPLETED" label="已完成" />
        <n-option value="CANCELLED" label="已取消" />
      </n-select>
      <n-button type="info" style="margin-left: 10px" @click="handleSearch">搜索</n-button>
      <n-button type="default" style="margin-left: 10px" @click="resetSearch">重置</n-button>
    </div>
    <div class="order-table">
      <n-data-table
        :columns="columns"
        :data="orders"
        :pagination="pagination"
        :remote="true"
        :loading="loading"
        :row-key="(row) => row.id"
        @update:page="handlePageChange"
        @update:page-size="handlePageSizeChange"
        bordered
      >
        <template #empty>
          <div style="padding: 40px; text-align: center">
            <n-empty description="暂无订单数据" />
          </div>
        </template>
      </n-data-table>
    </div>
  </div>
</template>

<script setup>
import { ref, h } from 'vue'
import { useMessage, NButton } from 'naive-ui'
import { productApi } from '@/api/product'

const message = useMessage()

const orders = ref([])
const loading = ref(false)
const searchKeyword = ref('')
const statusFilter = ref(null)

const columns = ref([
  { title: '订单ID', key: 'id', width: 80 },
  { title: '订单号', key: 'orderNo', width: 180 },
  { title: '用户', key: 'userName', width: 120, render: (row) => {
    return row.user?.nickname || row.user?.username || '未知'
  }},
  { title: '商品名称', key: 'productName', width: 150 },
  { title: '数量', key: 'productQuantity', width: 80 },
  { title: '单价', key: 'productPrice', width: 100, render: (row) => {
    return `¥${row.productPrice?.toFixed(2) || '0.00'}`
  }},
  { title: '小计', key: 'productSubtotal', width: 100, render: (row) => {
    return `¥${row.productSubtotal?.toFixed(2) || '0.00'}`
  }},
  { title: '总金额', key: 'totalAmount', width: 100, render: (row) => {
    return `¥${row.totalAmount?.toFixed(2) || '0.00'}`
  }},
  { title: '下单时间', key: 'createTime', width: 180, render: (row) => {
    return row.createTime ? new Date(row.createTime).toLocaleString('zh-CN') : '-'
  }}
])

const pagination = ref({
  page: 1,
  pageSize: 10,
  pageCount: 0,
  showSizePicker: true,
  pageSizeOptions: [10, 20, 50, 100],
  showQuickJumper: true,
})

const loadOrders = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
      keyword: searchKeyword.value || undefined,
      status: statusFilter.value || undefined
    }
    
    const res = await productApi.getAllOrders(params)
    const list = res.data.list || []
    const total = res.data.total || 0
    
    orders.value = list
    pagination.value.pageCount = Math.ceil(total / pagination.value.pageSize)
  } catch (error) {
    console.error('获取订单列表失败:', error)
    message.error('获取订单列表失败')
    orders.value = []
    pagination.value.pageCount = 0
  } finally {
    loading.value = false
  }
}

const handlePageChange = (page) => {
  pagination.value.page = page
  loadOrders()
}

const handlePageSizeChange = (pageSize) => {
  pagination.value.pageSize = pageSize
  pagination.value.page = 1
  loadOrders()
}

const handleSearch = () => {
  pagination.value.page = 1
  loadOrders()
}

const resetSearch = () => {
  searchKeyword.value = ''
  statusFilter.value = null
  pagination.value.page = 1
  loadOrders()
}

const handleViewDetail = (row) => {
  message.info(`查看订单详情：${row.orderNo}`)
}

const handleConfirmPickup = async (row) => {
  try {
    await productApi.confirmPickup(row.orderNo)
    message.success('提货确认成功')
    loadOrders()
  } catch (error) {
    console.error('确认提货失败:', error)
    message.error('操作失败')
  }
}

loadOrders()
</script>

<style scoped>
.order-management {
  padding: 20px;
}

.order-actions {
  display: flex;
  align-items: center;
  margin: 20px 0;
}

.order-table {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.table-actions {
  display: flex;
}
</style>