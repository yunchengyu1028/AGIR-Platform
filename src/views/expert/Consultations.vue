<template>
  <div class="consultations-management">
    <h1>咨询管理</h1>
    <div class="consultation-actions">
      <n-select v-model:value="status" placeholder="筛选状态" style="width: 150px;" @update:value="handleStatusChange">
        <n-option label="全部" value=""></n-option>
        <n-option label="待处理" value="PENDING"></n-option>
        <n-option label="已确认" value="CONFIRMED"></n-option>
        <n-option label="已完成" value="COMPLETED"></n-option>
        <n-option label="已取消" value="CANCELLED"></n-option>
      </n-select>
      <n-input v-model:value="searchKeyword" placeholder="搜索咨询" style="width: 300px; margin-left: 20px;" @keyup.enter="handleSearch"></n-input>
      <n-button type="info" style="margin-left: 10px" @click="handleSearch">搜索</n-button>
      <n-button type="default" style="margin-left: 10px" @click="resetSearch">重置</n-button>
    </div>
    <div class="consultation-table">
      <n-data-table
        :columns="columns"
        :data="consultations"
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
            <n-empty description="暂无咨询数据" />
          </div>
        </template>
      </n-data-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, h } from 'vue'
import { useMessage } from 'naive-ui'
import { expertApi } from '@/api/expert'
import { useUserStore } from '@/stores/user'

const message = useMessage()
const userStore = useUserStore()

const consultations = ref([])
const loading = ref(false)
const status = ref('')
const searchKeyword = ref('')

const columns = ref([
  { title: '预约ID', key: 'id', width: 100 },
  { title: '农户姓名', key: 'userName', width: 120 },
  { title: '服务类型', key: 'serviceType', width: 120, render: (row) => {
    const typeMap = { 'CONSULT': '在线咨询', 'EMERGENCY': '现场指导' }
    return typeMap[row.serviceType] || '未知'
  }},
  { title: '预约时间', key: 'appointmentTime', width: 200, render: (row) => {
    return row.appointmentTime ? new Date(row.appointmentTime).toLocaleString('zh-CN') : '-'
  }},
  { title: '联系电话', key: 'contactPhone', width: 150 },
  { title: '服务地址', key: 'address', width: 200 },
  { title: '问题描述', key: 'problemDesc', width: 300, ellipsis: { tooltip: true } },
  { title: '状态', key: 'status', width: 100, render: (row) => {
    const statusMap = { 'PENDING': '待处理', 'CONFIRMED': '已确认', 'COMPLETED': '已完成', 'CANCELLED': '已取消' }
    return statusMap[row.status] || '未知'
  }},
  { title: '操作', key: 'operation', width: 250, render: (row) => {
    return h('div', { class: 'table-actions' }, [
      h('n-button', { size: 'small', onClick: () => handleViewDetail(row) }, '查看详情'),
      row.status === 'PENDING' ? h('n-button', { size: 'small', type: 'primary', style: 'margin-left: 8px;', onClick: () => handleConfirm(row) }, '确认') : null,
      row.status === 'CONFIRMED' ? h('n-button', { size: 'small', type: 'success', style: 'margin-left: 8px;', onClick: () => handleComplete(row) }, '完成') : null,
      row.status !== 'CANCELLED' ? h('n-button', { size: 'small', type: 'danger', style: 'margin-left: 8px;', onClick: () => handleCancel(row) }, '取消') : null
    ])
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

const loadConsultations = async () => {
  if (!userStore.user?.id) {
    message.error('请先登录')
    return
  }

  loading.value = true
  try {
    const params = {
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
      status: status.value || undefined,
      keyword: searchKeyword.value || undefined
    }
    
    const res = await expertApi.getAppointmentList(userStore.user.id, 2, params)
    console.log('预约列表数据:', res.data)
    
    const list = res.data.list || []
    const total = res.data.total || 0
    
    consultations.value = list.map(item => ({
      ...item,
      userName: item.user?.nickname || item.user?.username || '未知',
      contactPhone: item.contactPhone || item.user?.phone || ''
    }))
    
    pagination.value.pageCount = Math.ceil(total / pagination.value.pageSize)
  } catch (error) {
    console.error('获取预约列表失败:', error)
    message.error('获取预约列表失败')
    consultations.value = []
    pagination.value.pageCount = 0
  } finally {
    loading.value = false
  }
}

const handlePageChange = (page) => {
  pagination.value.page = page
  loadConsultations()
}

const handlePageSizeChange = (pageSize) => {
  pagination.value.pageSize = pageSize
  pagination.value.page = 1
  loadConsultations()
}

const handleStatusChange = () => {
  pagination.value.page = 1
  loadConsultations()
}

const handleSearch = () => {
  pagination.value.page = 1
  loadConsultations()
}

const resetSearch = () => {
  status.value = ''
  searchKeyword.value = ''
  pagination.value.page = 1
  loadConsultations()
}

const handleViewDetail = (row) => {
  message.info(`查看预约详情：${row.id}`)
}

const handleConfirm = async (row) => {
  try {
    await expertApi.confirmAppointment(row.id)
    message.success('确认成功')
    loadConsultations()
  } catch (error) {
    console.error('确认预约失败:', error)
    message.error('确认失败')
  }
}

const handleComplete = async (row) => {
  try {
    await expertApi.completeAppointment(row.id)
    message.success('服务完成')
    loadConsultations()
  } catch (error) {
    console.error('完成服务失败:', error)
    message.error('操作失败')
  }
}

const handleCancel = async (row) => {
  try {
    await expertApi.cancelAppointment(row.id)
    message.success('已取消')
    loadConsultations()
  } catch (error) {
    console.error('取消预约失败:', error)
    message.error('操作失败')
  }
}

onMounted(() => {
  loadConsultations()
})
</script>

<style scoped>
.consultations-management {
  padding: 20px;
}

.consultation-actions {
  display: flex;
  align-items: center;
  margin: 20px 0;
}

.consultation-table {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.table-actions {
  display: flex;
}
</style>
