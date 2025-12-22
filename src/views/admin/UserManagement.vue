<template>
  <div class="user-management">
    <h1>用户管理</h1>
    <div class="user-actions">
      <n-button type="primary" @click="handleAddUser">添加用户</n-button>
      <n-input 
        v-model:value="searchKeyword" 
        placeholder="搜索用户" 
        style="width: 300px; margin-left: 20px;"
        @keyup.enter="handleSearch"
      >
        <template #icon>
          <n-icon>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </n-icon>
        </template>
      </n-input>
      <n-button type="info" style="margin-left: 10px;" @click="handleSearch">搜索</n-button>
      <n-button type="default" style="margin-left: 10px;" @click="resetSearch">重置</n-button>
    </div>
    <div class="user-table">
      <n-table 
        :columns="columns" 
        :data="users" 
        :pagination="pagination" 
        bordered
        :loading="loading"
        @update:page="handlePageChange"
        @update:page-size="handlePageSizeChange"
      >
        <template #body-cell-operation="{ row }">
          <div class="table-actions">
            <n-button size="small" type="primary" @click="handleEditUser(row)">编辑</n-button>
            <n-button size="small" type="danger" style="margin-left: 8px;" @click="handleDeleteUser(row)">删除</n-button>
            <n-button 
              size="small" 
              type="info" 
              style="margin-left: 8px;"
              @click="handleToggleStatus(row)"
            >
              {{ row.status === 1 ? '禁用' : '启用' }}
            </n-button>
          </div>
        </template>
        <template #empty>
          <div style="padding: 40px;">
            <n-empty description="暂无用户数据" />
          </div>
        </template>
      </n-table>
    </div>
    
    <!-- 编辑用户对话框 -->
    <n-modal 
      v-model:show="editModalVisible" 
      title="编辑用户" 
      preset="dialog"
      :close-on-esc="false"
      :close-on-click-modal="false"
    >
      <n-form ref="userFormRef" :model="editUserForm" :rules="userFormRules" label-width="80px">
        <n-form-item label="用户名" path="username">
          <n-input v-model:value="editUserForm.username" placeholder="请输入用户名" disabled />
        </n-form-item>
        <n-form-item label="昵称" path="nickname">
          <n-input v-model:value="editUserForm.nickname" placeholder="请输入昵称" />
        </n-form-item>
        <n-form-item label="手机号" path="phone">
          <n-input v-model:value="editUserForm.phone" placeholder="请输入手机号" />
        </n-form-item>
        <n-form-item label="角色" path="role">
          <n-select 
            v-model:value="editUserForm.role" 
            placeholder="请选择角色"
            :options="roleOptions"
          >
            <template #render-label="{ option }">
              <span>{{ getRoleLabel(option.value) }}</span>
            </template>
          </n-select>
        </n-form-item>
        <n-form-item label="状态" path="status">
          <n-switch v-model:value="editUserForm.status" :value="editUserForm.status === 1" />
        </n-form-item>
      </n-form>
      <template #footer>
        <n-space>
          <n-button @click="editModalVisible = false">取消</n-button>
          <n-button type="primary" @click="handleSaveUser">保存</n-button>
        </n-space>
      </template>
    </n-modal>
    
    <!-- 添加用户对话框 -->
    <n-modal 
      v-model:show="addModalVisible" 
      title="添加用户" 
      preset="dialog"
      :close-on-esc="false"
      :close-on-click-modal="false"
    >
      <n-form ref="addUserFormRef" :model="addUserForm" :rules="addUserFormRules" label-width="80px">
        <n-form-item label="用户名" path="username">
          <n-input v-model:value="addUserForm.username" placeholder="请输入用户名" />
        </n-form-item>
        <n-form-item label="密码" path="password">
          <n-input v-model:value="addUserForm.password" type="password" placeholder="请输入密码" />
        </n-form-item>
        <n-form-item label="确认密码" path="confirmPassword">
          <n-input v-model:value="addUserForm.confirmPassword" type="password" placeholder="请确认密码" />
        </n-form-item>
        <n-form-item label="昵称" path="nickname">
          <n-input v-model:value="addUserForm.nickname" placeholder="请输入昵称" />
        </n-form-item>
        <n-form-item label="手机号" path="phone">
          <n-input v-model:value="addUserForm.phone" placeholder="请输入手机号" />
        </n-form-item>
        <n-form-item label="角色" path="role">
          <n-select 
            v-model:value="addUserForm.role" 
            placeholder="请选择角色"
            :options="roleOptions"
          >
            <template #render-label="{ option }">
              <span>{{ getRoleLabel(option.value) }}</span>
            </template>
          </n-select>
        </n-form-item>
      </n-form>
      <template #footer>
        <n-space>
          <n-button @click="addModalVisible = false">取消</n-button>
          <n-button type="primary" @click="handleAddUserSubmit">保存</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { NIcon, useMessage } from 'naive-ui'
import api from '@/api/index.js'

// 用户管理组件
const users = ref([])
const loading = ref(false)
const searchKeyword = ref('')
const message = useMessage()

// 分页配置
const pagination = ref({
  pageSize: 10,
  showSizePicker: true,
  pageSizeOptions: ['10', '20', '50', '100'],
  page: 1,
  total: 0
})

// 角色选项
const roleOptions = ref(['ADMIN', 'EXPERT', 'FARMER'])

// 添加用户对话框
const addModalVisible = ref(false)
const addUserFormRef = ref(null)
const addUserForm = reactive({
  username: '',
  password: '',
  confirmPassword: '',
  nickname: '',
  phone: '',
  role: 'FARMER'
})

// 添加用户表单验证规则
const addUserFormRules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: (rule, value) => value === addUserForm.password, message: '两次输入密码不一致', trigger: 'blur' }
  ],
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, max: 20, message: '昵称长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' }
  ],
  role: [
    { required: true, message: '请选择角色', trigger: 'change' }
  ]
})

// 编辑用户对话框
const editModalVisible = ref(false)
const userFormRef = ref(null)
const editUserForm = reactive({
  id: null,
  username: '',
  nickname: '',
  phone: '',
  role: '',
  status: 1
})

// 表单验证规则
const userFormRules = reactive({
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, max: 20, message: '昵称长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' }
  ],
  role: [
    { required: true, message: '请选择角色', trigger: 'change' }
  ]
})

// 表格列配置
const columns = ref([
  { title: '用户ID', key: 'id', width: 80 },
  { title: '用户名', key: 'username', width: 150 },
  { title: '昵称', key: 'nickname', width: 150 },
  { title: '手机号', key: 'phone', width: 150 },
  { title: '角色', key: 'role', width: 120, render: (row) => {
    return getRoleLabel(row.role)
  }},
  { title: '状态', key: 'status', width: 100, render: (row) => {
    return row.status === 1 ? '启用' : '禁用'
  }},
  { title: '注册时间', key: 'createTime', width: 200 },
  { title: '认证状态', key: 'authStatus', width: 120, render: (row) => {
    const statusMap = { 0: '未认证', 1: '审核中', 2: '已认证' }
    return statusMap[row.authStatus] || '未知'
  }},
  { title: '操作', key: 'operation', width: 200 }
])

// 页面加载时获取用户列表
onMounted(() => {
  fetchUsers()
})

// 获取用户列表
const fetchUsers = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
      keyword: searchKeyword.value
    }
    // 调用用户列表API
    const response = await api.get('/user/list', { params })
    users.value = response.data || []
    pagination.value.total = users.value.length || 0
    message.success('获取用户列表成功')
  } catch (error) {
    console.error('获取用户列表失败:', error)
    message.error('获取用户列表失败')
    users.value = []
    pagination.value.total = 0
  } finally {
    loading.value = false
  }
}

// 分页变化处理
const handlePageChange = (page) => {
  pagination.value.page = page
  fetchUsers()
}

// 每页条数变化处理
const handlePageSizeChange = (pageSize) => {
  pagination.value.pageSize = pageSize
  pagination.value.page = 1
  fetchUsers()
}

// 搜索处理
const handleSearch = () => {
  pagination.value.page = 1
  fetchUsers()
}

// 重置搜索
const resetSearch = () => {
  searchKeyword.value = ''
  pagination.value.page = 1
  fetchUsers()
}

// 添加用户
const handleAddUser = () => {
  // 重置表单
  Object.assign(addUserForm, {
    username: '',
    password: '',
    confirmPassword: '',
    nickname: '',
    phone: '',
    role: 'FARMER'
  })
  // 打开添加用户对话框
  addModalVisible.value = true
}

// 编辑用户
const handleEditUser = (row) => {
  // 复制用户数据到编辑表单
  Object.assign(editUserForm, row)
  editModalVisible.value = true
}

// 删除用户
const handleDeleteUser = async (row) => {
  try {
    // 显示确认对话框
    const result = await message.warning(
      `确定要删除用户 ${row.username} 吗？删除后无法恢复。`,
      { showIcon: true, type: 'warning', duration: 0, closable: true, positiveText: '确定', negativeText: '取消' }
    )
    
    // 如果用户点击了确定按钮
    if (result === 'positive') {
      // 调用删除用户API
      const response = await api.delete(`/user/${row.id}`)
      message.success('删除用户成功')
      
      // 刷新用户列表
      fetchUsers()
    }
  } catch (error) {
    console.error('删除用户失败:', error)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('删除用户失败')
    }
  }
}

// 切换用户状态
const handleToggleStatus = async (row) => {
  const newStatus = row.status === 1 ? 0 : 1
  const statusText = newStatus === 1 ? '启用' : '禁用'
  
  try {
    // 调用更新用户状态API
    const response = await api.put(`/user/${row.id}/status`, {}, { 
      params: { status: newStatus } 
    })
    message.success(`${statusText}用户成功`)
    
    // 刷新用户列表
    fetchUsers()
  } catch (error) {
    console.error(`${statusText}用户失败:`, error)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error(`${statusText}用户失败`)
    }
  }
}

// 保存用户编辑
const handleSaveUser = async () => {
  if (!userFormRef.value) return
  
  try {
    await userFormRef.value.validate()
    // 调用更新用户API
    const response = await api.put(`/user/${editUserForm.id}`, editUserForm)
    message.success('用户信息更新成功')
    editModalVisible.value = false
    fetchUsers() // 刷新用户列表
  } catch (error) {
    console.error('更新用户失败:', error)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('更新用户失败')
    }
  }
}

// 提交添加用户
const handleAddUserSubmit = async () => {
  if (!addUserFormRef.value) return
  
  try {
    await addUserFormRef.value.validate()
    
    // 调用添加用户API
    const response = await api.post('/user', addUserForm)
    message.success('添加用户成功')
    
    // 关闭对话框
    addModalVisible.value = false
    
    // 刷新用户列表
    fetchUsers()
  } catch (error) {
    console.error('添加用户失败:', error)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('添加用户失败')
    }
  }
}

// 获取角色标签
const getRoleLabel = (role) => {
  const roleMap = { 'ADMIN': '管理员', 'EXPERT': '专家', 'FARMER': '农户' }
  return roleMap[role] || role
}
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