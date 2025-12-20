<template>
  <div class="consultations-management">
    <h1>咨询管理</h1>
    <div class="consultation-actions">
      <n-select v-model:value="status" placeholder="筛选状态" style="width: 150px;">
        <n-option label="全部" value=""></n-option>
        <n-option label="待处理" value="0"></n-option>
        <n-option label="已处理" value="1"></n-option>
        <n-option label="已关闭" value="2"></n-option>
      </n-select>
      <n-input placeholder="搜索咨询" style="width: 300px; margin-left: 20px;"></n-input>
    </div>
    <div class="consultation-table">
      <n-table :columns="columns" :data="consultations" :pagination="pagination" bordered>
        <template #body-cell-operation="{ row }">
          <div class="table-actions">
            <n-button size="small" type="primary">查看详情</n-button>
            <n-button size="small" type="success" style="margin-left: 8px;" v-if="row.status === 0">处理</n-button>
            <n-button size="small" type="danger" style="margin-left: 8px;">关闭</n-button>
          </div>
        </template>
      </n-table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 咨询管理组件
const consultations = ref([])
const status = ref('')
const columns = ref([
  { title: '咨询ID', key: 'id', width: 100 },
  { title: '农户ID', key: 'farmerId', width: 100 },
  { title: '农户姓名', key: 'farmerName', width: 120 },
  { title: '咨询类型', key: 'type', width: 120 },
  { title: '标题', key: 'title', width: 250 },
  { title: '创建时间', key: 'createTime', width: 200 },
  { title: '状态', key: 'status', width: 100, render: (row) => {
    const statusMap = { '0': '待处理', '1': '已处理', '2': '已关闭' }
    return statusMap[row.status] || '未知'
  }},
  { title: '操作', key: 'operation', width: 180 }
])
const pagination = ref({
  pageSize: 10,
  showSizePicker: true,
  pageSizeOptions: ['10', '20', '50', '100']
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