<template>
  <div class="detection-management">
    <h1>检测管理</h1>
    <div class="detection-actions">
      <n-input placeholder="搜索检测记录" style="width: 300px;"></n-input>
    </div>
    <div class="detection-table">
      <n-table :columns="columns" :data="detections" :pagination="pagination" bordered>
        <template #body-cell-operation="{ row }">
          <div class="table-actions">
            <n-button size="small" type="primary">查看详情</n-button>
            <n-button size="small" type="danger" style="margin-left: 8px;">删除</n-button>
          </div>
        </template>
      </n-table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 检测管理组件
const detections = ref([])
const columns = ref([
  { title: '检测ID', key: 'id', width: 100 },
  { title: '用户ID', key: 'userId', width: 100 },
  { title: '作物类型', key: 'cropType', width: 120 },
  { title: '病虫害名称', key: 'pestName', width: 150 },
  { title: '置信度', key: 'confidence', width: 100, render: (row) => `${(row.confidence * 100).toFixed(1)}%` },
  { title: '检测时间', key: 'detectTime', width: 200 },
  { title: '状态', key: 'status', width: 100, render: (row) => {
    return row.status === 1 ? '已处理' : '未处理'
  }},
  { title: '操作', key: 'operation', width: 150 }
])
const pagination = ref({
  pageSize: 10,
  showSizePicker: true,
  pageSizeOptions: ['10', '20', '50', '100']
})
</script>

<style scoped>
.detection-management {
  padding: 20px;
}

.detection-actions {
  margin: 20px 0;
}

.detection-table {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.table-actions {
  display: flex;
}
</style>