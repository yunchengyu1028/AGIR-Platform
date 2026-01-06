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
      <n-data-table
        :columns="columns"
        :data="users"
        :pagination="pagination"
        bordered
        :loading="loading"
        @update:page="handlePageChange"
        @update:page-size="handlePageSizeChange"
        :row-key="(row) => row.id"
      />
      <div v-if="users.length === 0 && !loading" style="padding: 40px; text-align: center;">
        <n-empty description="暂无用户数据" />
      </div>
    </div>

    <!-- 编辑用户对话框 -->
    <n-modal
      v-model:show="editModalVisible"
      title="编辑用户"
      preset="dialog"
      :close-on-esc="false"
      :close-on-click-modal="false"
      @positive-click="handleSaveUser"
      @negative-click="editModalVisible = false"
      positive-text="保存"
      negative-text="取消"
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
          />
        </n-form-item>
        <n-form-item label="状态" path="status">
          <n-switch
            v-model:value="editUserForm.status"
            :checked-value="1"
            :unchecked-value="0"
          />
        </n-form-item>
      </n-form>
    </n-modal>

    <!-- 添加用户对话框 -->
    <n-modal
      v-model:show="addModalVisible"
      title="添加用户"
      preset="dialog"
      :close-on-esc="false"
      :close-on-click-modal="false"
      @positive-click="handleAddUserSubmit"
      @negative-click="addModalVisible = false"
      positive-text="保存"
      negative-text="取消"
    >
      <n-form ref="addUserFormRef" :model="addUserForm" :rules="addUserFormRules" label-width="80px">
        <n-form-item label="用户名" path="username">
          <n-input v-model:value="addUserForm.username" placeholder="请输入用户名" />
        </n-form-item>
        <n-form-item label="密码" path="password">
          <n-input v-model:value="addUserForm.password" type="password" placeholder="请输入密码" />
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
          />
        </n-form-item>
      </n-form>
    </n-modal>

    <!-- 删除用户确认对话框 -->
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
      <p>确定要删除用户 <strong>{{ deleteTargetUser?.username }}</strong> 吗？</p>
      <p style="color: #ff4d4f; margin-top: 8px;">删除后将无法恢复！</p>
    </n-modal>

    <!-- 认证用户确认对话框 -->
    <n-modal
      v-model:show="certifyModalVisible"
      title="用户认证"
      preset="dialog"
      type="info"
      :close-on-esc="false"
      :close-on-click-modal="false"
      @positive-click="confirmCertify"
      @negative-click="cancelCertify"
      positive-text="确认认证"
      negative-text="取消"
    >
      <p>确定要将用户 <strong>{{ certifyTargetUser?.username }}</strong> 认证为专家吗？</p>
      <div style="margin-top: 12px; padding: 12px; background: #f5f5f5; border-radius: 4px;">
        <div style="font-weight: bold; margin-bottom: 8px;">认证材料：</div>
        <div style="color: #333; white-space: pre-wrap; line-height: 1.6;">{{ certifyTargetUser?.authMaterials || '无认证材料' }}</div>
      </div>
      <p style="color: #1890ff; margin-top: 12px;">认证后该用户将获得专家权限和相关功能。</p>
    </n-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, h } from 'vue'
import { NIcon, useMessage, NButton } from 'naive-ui'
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
  pageSizeOptions: [10, 20, 50, 100],
  page: 1,
  total: 0,
  prefix: (item) => `共 ${item.total} 条`
})

// 角色选项 - Naive UI需要对象格式
const roleOptions = ref([
  { label: '农户', value: 'FARMER' },
  { label: '管理员', value: 'ADMIN' },
  { label: '专家', value: 'EXPERT' }
])

// 添加用户对话框
const addModalVisible = ref(false)
const addUserFormRef = ref(null)
const addUserForm = reactive({
  username: '',
  password: '',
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

// 删除用户对话框
const deleteModalVisible = ref(false)
const deleteTargetUser = ref(null)

// 认证用户对话框
const certifyModalVisible = ref(false)
const certifyTargetUser = ref(null)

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
  {
    title: '用户ID',
    key: 'id',
    width: 80,
    render: (row) => row.id || '-'
  },
  {
    title: '用户名',
    key: 'username',
    width: 150,
    render: (row) => row.username || '-'
  },
  {
    title: '昵称',
    key: 'nickname',
    width: 150,
    render: (row) => row.nickname || '-'
  },
  {
    title: '手机号',
    key: 'phone',
    width: 150,
    render: (row) => row.phone || '-'
  },
  {
    title: '角色',
    key: 'role',
    width: 120,
    render: (row) => getRoleLabel(row.role)
  },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row) => row.status === 1 ? '启用' : '禁用'
  },
  {
    title: '注册时间',
    key: 'createTime',
    width: 200,
    render: (row) => row.createTime || '-'
  },
  {
    title: '操作',
    key: 'operation',
    width: 180,
    render: (row) => {
      const buttons = [
        h(NButton, {
          size: 'small',
          type: 'primary',
          onClick: () => handleEditUser(row),
          style: { marginRight: '8px' }
        }, '编辑'),
        h(NButton, {
          size: 'small',
          type: 'error',
          onClick: () => handleDeleteUser(row),
          style: { marginRight: '8px' }
        }, '删除')
      ]

      // 只有专家角色才显示认证按钮
      if (row.role === 'EXPERT') {
        buttons.push(h(NButton, {
          size: 'small',
          type: 'info',
          onClick: () => handleCertifyUser(row),
          disabled: row.authStatus === 2,
          style: { marginRight: '8px' }
        }, row.authStatus === 2 ? '已认证' : '认证'))
      }

      return h('div', { class: 'table-actions' }, buttons)
    }
  }
])

// 页面加载时获取用户列表
onMounted(() => {
  console.log('[UserManagement] Component mounted')
  console.log('[UserManagement] Initial roleOptions:', JSON.stringify(roleOptions.value))
  console.log('[UserManagement] Initial addModalVisible:', addModalVisible.value)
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

    // 处理响应数据 - 后端返回标准Result格式 {code: 200, data: [...]}
    let userData = null

    if (response && response.code === 200 && Array.isArray(response.data)) {
      // 标准Result格式: {code: 200, data: [...]}
      userData = response.data
    } else if (Array.isArray(response)) {
      // 兼容直接返回数组的情况
      userData = response
    } else if (response && response.data && Array.isArray(response.data)) {
      // 其他可能的格式
      userData = response.data
    } else {
      throw new Error('响应格式不正确')
    }

    if (userData && Array.isArray(userData)) {
      // 为每个用户数据添加nickname字段（如果为null则设为空字符串）
      const processedData = userData.map(user => ({
        ...user,
        nickname: user.nickname || '', // 避免null值导致显示问题
        phone: user.phone || '',
        username: user.username || '',
        role: user.role || 'FARMER',
        status: user.status ?? 1,
        authStatus: user.authStatus ?? 0,
        createTime: user.createTime || ''
      }))

      users.value = processedData
      pagination.value.total = userData.length
      message.success(`获取用户列表成功，共 ${userData.length} 条数据`)
    } else {
      users.value = []
      pagination.value.total = 0
      message.warning('获取到的数据格式不正确')
    }
  } catch (error) {
    // 如果是后端不可用，提示用户
    if (error.code === 'BACKEND_UNAVAILABLE') {
      message.error('后端服务不可用，请检查服务器状态')
    } else if (error.message === '响应格式不正确') {
      message.error('数据格式异常，请检查后端接口')
    } else {
      message.error('获取用户列表失败: ' + (error.message || '未知错误'))
    }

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
  console.log('[UserManagement] handleAddUser called')
  // 重置表单
  Object.assign(addUserForm, {
    username: '',
    password: '',
    nickname: '',
    phone: '',
    role: 'FARMER'
  })
  console.log('[UserManagement] addUserForm after reset:', { ...addUserForm })
  // 打开添加用户对话框
  addModalVisible.value = true
  console.log('[UserManagement] addModalVisible set to:', addModalVisible.value)
  console.log('[UserManagement] roleOptions:', JSON.stringify(roleOptions.value))
}

// 编辑用户
const handleEditUser = (row) => {
  // 复制用户数据到编辑表单
  Object.assign(editUserForm, row)
  editModalVisible.value = true
}

// 删除用户
const handleDeleteUser = (row) => {
  // 设置要删除的用户信息
  deleteTargetUser.value = row
  // 显示删除确认弹窗
  deleteModalVisible.value = true
}

// 确认删除
const confirmDelete = async () => {
  if (!deleteTargetUser.value) return

  try {
    console.log('[UserManagement] Deleting user:', deleteTargetUser.value.id)
    const response = await api.delete(`/user/${deleteTargetUser.value.id}`)
    console.log('[UserManagement] Delete response:', response)

    message.success('删除用户成功')

    // 关闭弹窗
    deleteModalVisible.value = false

    // 清空目标用户
    deleteTargetUser.value = null

    // 刷新用户列表
    fetchUsers()
  } catch (error) {
    console.error('[UserManagement] 删除用户失败:', error)
    console.error('[UserManagement] Error details:', error.message, error.code, error.response)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('删除用户失败')
    }
  }
}

// 取消删除
const cancelDelete = () => {
  deleteModalVisible.value = false
  deleteTargetUser.value = null
}

// 认证用户
const handleCertifyUser = (row) => {
  // 设置要认证的用户信息
  certifyTargetUser.value = row
  // 显示认证确认弹窗
  certifyModalVisible.value = true
}

// 确认认证
const confirmCertify = async () => {
  if (!certifyTargetUser.value) return

  try {
    console.log('[UserManagement] Certifying user:', certifyTargetUser.value.id)
    // 调用认证API，将authStatus设置为2（已认证）
    const response = await api.put(`/user/${certifyTargetUser.value.id}/auth-status`, {}, {
      params: { authStatus: 2 }
    })
    console.log('[UserManagement] Certify response:', response)

    message.success('用户认证成功')

    // 关闭弹窗
    certifyModalVisible.value = false

    // 清空目标用户
    certifyTargetUser.value = null

    // 刷新用户列表
    fetchUsers()
  } catch (error) {
    console.error('[UserManagement] 认证用户失败:', error)
    console.error('[UserManagement] Error details:', error.message, error.code, error.response)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('认证用户失败')
    }
  }
}

// 取消认证
const cancelCertify = () => {
  certifyModalVisible.value = false
  certifyTargetUser.value = null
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

// 保存用户编辑 - 用于 @positive-click 事件
const handleSaveUser = async () => {
  console.log('[UserManagement] handleSaveUser called')
  if (!userFormRef.value) {
    console.log('[UserManagement] ERROR: userFormRef is null')
    message.error('表单引用为空，无法提交')
    return false
  }

  try {
    console.log('[UserManagement] Starting form validation...')
    await userFormRef.value.validate()
    console.log('[UserManagement] Form validation passed')

    // 调用更新用户API
    console.log('[UserManagement] Calling API with data:', { ...editUserForm })
    const response = await api.put(`/user/${editUserForm.id}`, editUserForm)
    console.log('[UserManagement] API response:', response)

    message.success('用户信息更新成功')

    // 刷新用户列表
    fetchUsers()

    // 返回 true 允许关闭对话框
    return true
  } catch (error) {
    console.error('[UserManagement] 更新用户失败:', error)
    console.error('[UserManagement] Error details:', error.message, error.code, error.response)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('更新用户失败')
    }
    // 返回 false 阻止关闭对话框
    return false
  }
}

// 提交添加用户 - 用于 @positive-click 事件
const handleAddUserSubmit = async () => {
  console.log('[UserManagement] handleAddUserSubmit called')
  console.log('[UserManagement] addUserFormRef value:', addUserFormRef.value)
  console.log('[UserManagement] addUserForm data:', { ...addUserForm })

  if (!addUserFormRef.value) {
    console.log('[UserManagement] ERROR: addUserFormRef is null')
    message.error('表单引用为空，无法提交')
    return false // 返回 false 阻止关闭对话框
  }

  try {
    console.log('[UserManagement] Starting form validation...')
    await addUserFormRef.value.validate()
    console.log('[UserManagement] Form validation passed')

    // 调用添加用户API
    console.log('[UserManagement] Calling API with data:', { ...addUserForm })
    const response = await api.post('/user', addUserForm)
    console.log('[UserManagement] API response:', response)

    message.success('添加用户成功')

    // 刷新用户列表
    fetchUsers()

    // 返回 true 允许关闭对话框
    return true
  } catch (error) {
    console.error('[UserManagement] 添加用户失败:', error)
    console.error('[UserManagement] Error details:', error.message, error.code, error.response)
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('添加用户失败')
    }
    // 返回 false 阻止关闭对话框
    return false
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