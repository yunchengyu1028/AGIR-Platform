<template>
  <div class="expert-dashboard">
    <h1>专家控制台</h1>
    <div class="expert-stats">
      <div class="stat-card">
        <h3>咨询管理</h3>
        <p>处理农户咨询请求</p>
        <n-button type="primary" @click="$router.push('/expert/consultations')">进入咨询管理</n-button>
      </div>
      <div class="stat-card">
        <h3>我的资料</h3>
        <p>管理个人信息</p>
        <n-button type="primary" @click="handleEditProfile">编辑资料</n-button>
      </div>
      <div class="stat-card">
        <h3>评价记录</h3>
        <p>查看农户评价</p>
        <n-button type="primary" @click="handleViewReviews">查看评价</n-button>
      </div>
    </div>

    <n-modal
      v-model:show="editProfileVisible"
      title="编辑个人资料"
      preset="dialog"
      :close-on-esc="false"
      :close-on-click-modal="false"
      @positive-click="handleSaveProfile"
      @negative-click="editProfileVisible = false"
      positive-text="保存"
      negative-text="取消"
    >
      <n-form ref="profileFormRef" :model="profileForm" :rules="profileRules" label-width="80px">
        <n-form-item label="用户名" path="username">
          <n-input v-model:value="profileForm.username" placeholder="请输入用户名" disabled />
        </n-form-item>
        <n-form-item label="昵称" path="nickname">
          <n-input v-model:value="profileForm.nickname" placeholder="请输入昵称" />
        </n-form-item>
        <n-form-item label="手机号" path="phone">
          <n-input v-model:value="profileForm.phone" placeholder="请输入手机号" />
        </n-form-item>
        <n-form-item label="专业领域" path="specialty">
          <n-input v-model:value="profileForm.specialty" placeholder="请输入专业领域" />
        </n-form-item>
        <n-form-item label="个人简介" path="bio">
          <n-input
            v-model:value="profileForm.bio"
            type="textarea"
            placeholder="请输入个人简介"
            :autosize="{ minRows: 3, maxRows: 6 }"
          />
        </n-form-item>
      </n-form>
    </n-modal>

    <n-modal
      v-model:show="reviewsVisible"
      title="评价记录"
      preset="card"
      :style="{ width: '800px' }"
    >
      <n-data-table
        :columns="reviewColumns"
        :data="reviews"
        :pagination="reviewPagination"
        :loading="reviewsLoading"
        :row-key="(row) => row.id"
        @update:page="handleReviewPageChange"
        bordered
      >
        <template #empty>
          <div style="padding: 40px; text-align: center">
            <n-empty description="暂无评价记录" />
          </div>
        </template>
      </n-data-table>
    </n-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, h } from 'vue'
import { useMessage, NButton, NRate } from 'naive-ui'
import { authApi } from '@/api/auth'
import { expertApi } from '@/api/expert'
import { useUserStore } from '@/stores/user'

const message = useMessage()
const userStore = useUserStore()

const editProfileVisible = ref(false)
const reviewsVisible = ref(false)
const profileFormRef = ref(null)

const profileForm = reactive({
  username: '',
  nickname: '',
  phone: '',
  specialty: '',
  bio: ''
})

const profileRules = reactive({
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, max: 20, message: '昵称长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' }
  ],
  specialty: [
    { required: true, message: '请输入专业领域', trigger: 'blur' }
  ],
  bio: [
    { required: true, message: '请输入个人简介', trigger: 'blur' }
  ]
})

const reviews = ref([])
const reviewsLoading = ref(false)
const reviewPagination = ref({
  page: 1,
  pageSize: 10,
  pageCount: 0,
  showSizePicker: true,
  pageSizeOptions: [10, 20, 50],
  showQuickJumper: true
})

const reviewColumns = ref([
  { title: '评价ID', key: 'id', width: 80 },
  { title: '农户', key: 'userName', width: 120 },
  { title: '评分', key: 'rating', width: 150, render: (row) => {
    return h(NRate, { value: row.rating, readonly: true, size: 'small' })
  }},
  { title: '评价内容', key: 'content', width: 300, ellipsis: { tooltip: true } },
  { title: '评价时间', key: 'createTime', width: 180, render: (row) => {
    return row.createTime ? new Date(row.createTime).toLocaleString('zh-CN') : '-'
  }}
])

const handleEditProfile = async () => {
  if (!userStore.user?.id) {
    message.error('请先登录')
    return
  }
  
  try {
    const res = await authApi.getProfile(userStore.user.id)
    const user = res.data
    Object.assign(profileForm, {
      username: user.username || '',
      nickname: user.nickname || '',
      phone: user.phone || '',
      specialty: user.specialty || '',
      bio: user.bio || ''
    })
    editProfileVisible.value = true
  } catch (error) {
    console.error('获取用户信息失败:', error)
    message.error('获取用户信息失败')
  }
}

const handleSaveProfile = async () => {
  if (!profileFormRef.value) {
    message.error('表单引用为空，无法提交')
    return false
  }
  
  if (!userStore.user?.id) {
    message.error('请先登录')
    return false
  }
  
  try {
    await profileFormRef.value.validate()
    
    const updateData = {
      nickname: profileForm.nickname,
      phone: profileForm.phone,
      specialty: profileForm.specialty,
      bio: profileForm.bio
    }
    
    await authApi.updateExpert(userStore.user.id, updateData)
    
    message.success('个人资料更新成功')
    editProfileVisible.value = false
    
    await userStore.getProfile()
    
    return true
  } catch (error) {
    if (error.message) {
      message.error(error.message)
    } else {
      message.error('更新个人资料失败')
    }
    return false
  }
}

const handleViewReviews = async () => {
  if (!userStore.user?.id) {
    message.error('请先登录')
    return
  }
  
  reviewsVisible.value = true
  await loadReviews()
}

const loadReviews = async () => {
  if (!userStore.user?.id) {
    return
  }
  
  reviewsLoading.value = true
  try {
    const params = {
      page: reviewPagination.value.page,
      pageSize: reviewPagination.value.pageSize
    }
    
    const res = await expertApi.getExpertReviews(userStore.user.id, params)
    const list = res.data.list || []
    const total = res.data.total || 0
    
    reviews.value = list.map(item => ({
      ...item,
      userName: item.user?.nickname || item.user?.username || '未知'
    }))
    
    reviewPagination.value.pageCount = Math.ceil(total / reviewPagination.value.pageSize)
  } catch (error) {
    console.error('获取评价记录失败:', error)
    message.error('获取评价记录失败')
    reviews.value = []
    reviewPagination.value.pageCount = 0
  } finally {
    reviewsLoading.value = false
  }
}

const handleReviewPageChange = (page) => {
  reviewPagination.value.page = page
  loadReviews()
}
</script>

<style scoped>
.expert-dashboard {
  padding: 20px;
}

.expert-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 20px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.stat-card h3 {
  margin-bottom: 10px;
  color: #18a058;
}

.stat-card p {
  margin-bottom: 20px;
  color: #666;
}
</style>