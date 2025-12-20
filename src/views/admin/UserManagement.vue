<template>
  <div class="user-management">
    <h1>用户管理</h1>
    <div class="user-actions">
      <n-button type="primary">添加用户</n-button>
      <n-input placeholder="搜索用户" style="width: 300px; margin-left: 20px;"></n-input>
    </div>
    <div class="user-table">
      <n-table :columns="columns" :data="users" :pagination="pagination" bordered>
        <template #body-cell-operation="{ row }">
          <div class="table-actions">
            <n-button size="small" type="primary">编辑</n-button>
            <n-button size="small" type="danger" style="margin-left: 8px;">删除</n-button>
            <n-button size="small" type="info" style="margin-left: 8px;">
              {{ row.status === 1 ? '禁用' : '启用' }}
            </n-button>
          </div>
        </template>
      </n-table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 用户管理组件
const users = ref([])
const columns = ref([
  { title: '用户ID', key: 'id', width: 80 },
  { title: '用户名', key: 'username', width: 150 },
  { title: '手机号', key: 'phone', width: 150 },
  { title: '角色', key: 'role', width: 120, render: (row) => {
    const roleMap = { 'ADMIN': '管理员', 'EXPERT': '专家', 'FARMER': '农户' }
    return roleMap[row.role] || row.role
  }},
  { title: '状态', key: 'status', width: 100, render: (row) => {
    return row.status === 1 ? '启用' : '禁用'
  }},
  { title: '注册时间', key: 'createTime', width: 200 },
  { title: '操作', key: 'operation', width: 200 }
])
const pagination = ref({
  pageSize: 10,
  showSizePicker: true,
  pageSizeOptions: ['10', '20', '50', '100']
})
</script>

<style scoped>
.user-management {
  padding: 20px;
}

.user-actions {
  display: flex;
  align-items: center;
  margin: 20px 0;
}

.user-table {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.table-actions {
  display: flex;
}
</style>