<template>
  <div class="expert-container">
    <n-space vertical size="large">
      <!-- 页面标题 -->
      <div class="page-header">
        <h2>👨‍🌾 专家服务</h2>
        <p>预约农业专家，获取专业指导</p>
      </div>

      <!-- 专家列表 -->
      <n-grid :cols="2" :x-gap="16" :y-gap="16" responsive="screen">
        <n-gi v-for="expert in experts" :key="expert.id">
          <n-card hoverable class="expert-card">
            <div class="expert-header">
              <div class="expert-info">
                <h3>{{ expert.name }}</h3>
                <p class="expert-title">{{ expert.title }}</p>
                <div class="expert-rating">
                  <n-rate :value="expert.rating" readonly size="small" />
                  <span>{{ expert.rating }} ({{ expert.reviewCount }}评价)</span>
                </div>
              </div>
            </div>
            
            <n-divider />
            
            <div class="expert-details">
              <div class="expert-specialties">
                <h4>专业领域</h4>
                <n-space>
                  <n-tag 
                    v-for="specialty in expert.specialties" 
                    :key="specialty"
                    type="info"
                    size="small"
                  >
                    {{ specialty }}
                  </n-tag>
                </n-space>
              </div>
              
              <div class="expert-experience">
                <h4>从业经验</h4>
                <p>{{ expert.experience }}</p>
              </div>
              
              <div class="expert-services">
                <h4>服务内容</h4>
                <n-list size="small">
                  <n-list-item v-for="service in expert.services" :key="service.name">
                    <div class="service-item">
                      <span>{{ service.name }}</span>
                      <span class="service-price">￥{{ service.price }}/次</span>
                    </div>
                  </n-list-item>
                </n-list>
              </div>
            </div>
            
            <template #action>
              <n-button type="primary" @click="handleAppointment(expert)">
                预约咨询
              </n-button>
            </template>
          </n-card>
        </n-gi>
      </n-grid>
    </n-space>

    <!-- 预约对话框 -->
    <n-modal v-model:show="showAppointmentModal" preset="dialog" title="预约专家">
      <template #header>
        <div>预约专家 - {{ selectedExpert?.name }}</div>
      </template>
      
      <n-form ref="appointmentFormRef" :model="appointmentForm" :rules="appointmentRules">
        <n-form-item label="服务类型" path="serviceType">
          <n-select
            v-model:value="appointmentForm.serviceType"
            :options="serviceOptions"
            placeholder="请选择服务类型"
          />
        </n-form-item>

        <n-form-item label="预约时间" path="appointmentTime">
          <n-date-picker
            v-model:value="appointmentForm.appointmentTime"
            type="datetime"
            placeholder="请选择预约时间"
            :is-date-disabled="isDateDisabled"
            @update:value="handleDateChange"
          />
        </n-form-item>
        
        <n-form-item label="联系电话" path="phone">
          <n-input 
            v-model:value="appointmentForm.phone"
            placeholder="请输入联系电话"
          />
        </n-form-item>
        
        <n-form-item label="服务地址" path="address">
          <n-input 
            v-model:value="appointmentForm.address"
            type="textarea"
            placeholder="请输入详细地址"
            :rows="2"
          />
        </n-form-item>
        
        <n-form-item label="问题描述" path="description">
          <n-input 
            v-model:value="appointmentForm.description"
            type="textarea"
            placeholder="请详细描述遇到的问题"
            :rows="3"
          />
        </n-form-item>
      </n-form>
      
      <template #action>
        <n-space>
          <n-button @click="showAppointmentModal = false">取消</n-button>
          <n-button type="primary" @click="handleSubmitAppointment" :loading="submitting">
            确认预约
          </n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useMessage } from 'naive-ui'
import { expertApi } from '@/api/expert'
import { useUserStore } from '@/stores/user'

const message = useMessage()
const userStore = useUserStore()

const experts = ref([])
const loading = ref(false)

const showAppointmentModal = ref(false)
const selectedExpert = ref(null)
const submitting = ref(false)
const appointmentFormRef = ref(null)

const appointmentForm = ref({
  serviceType: null,
  appointmentTime: null,
  phone: '',
  address: '',
  description: ''
})

const appointmentRules = {
  serviceType: { required: true, message: '请选择服务类型', trigger: 'change' },
  appointmentTime: {
    required: true,
    message: '请选择预约时间',
    trigger: ['change', 'blur'],
    validator: (rule, value) => {
      console.log('校验器被调用，value:', value, 'type:', typeof value)
      if (!value) {
        return new Error('请选择预约时间')
      }
      return true
    }
  },
  phone: { required: true, message: '请输入联系电话', trigger: 'blur' },
  address: { required: true, message: '请输入服务地址', trigger: 'blur' },
  description: { required: true, message: '请描述遇到的问题', trigger: 'blur' }
}

const serviceOptions = [
  { label: '在线咨询', value: 'CONSULT' },
  { label: '现场指导', value: 'EMERGENCY' }
]

const loadExperts = async () => {
  loading.value = true
  try {
    const res = await expertApi.getExpertList()
    console.log('专家列表数据:', res.data)

    experts.value = res.data.map(user => ({
      id: user.id,
      name: user.nickname || user.username,
      title: '农业专家',
      avatar: user.avatar || 'https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg',
      rating: 4.5,
      reviewCount: 0,
      specialties: ['农业咨询', '技术指导'],
      experience: user.authMaterials || '专业农业专家',
      services: [
        { name: '在线咨询', price: 50 },
        { name: '现场指导', price: 200 }
      ]
    }))
  } catch (error) {
    console.error('获取专家列表失败:', error)
    message.error('获取专家列表失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadExperts()
})

const handleAppointment = (expert) => {
  selectedExpert.value = expert
  showAppointmentModal.value = true
  // 重置表单
  appointmentForm.value = {
    serviceType: null,
    appointmentTime: null,
    phone: '',
    address: '',
    description: ''
  }
}

const handleDateChange = (value) => {
  console.log('预约时间变化:', value)
  console.log('预约时间类型:', typeof value)
  appointmentForm.value.appointmentTime = value
  console.log('表单中的预约时间:', appointmentForm.value.appointmentTime)
}

const handleSubmitAppointment = async () => {
  if (!userStore.user?.id) {
    message.error('请先登录')
    return
  }

  console.log('表单数据:', appointmentForm.value)
  console.log('预约时间:', appointmentForm.value.appointmentTime)
  console.log('预约时间类型:', typeof appointmentForm.value.appointmentTime)

  // 手动触发表单校验
  try {
    await appointmentFormRef.value?.validate()
  } catch (error) {
    console.log('表单校验失败:', error)
    return
  }

  submitting.value = true

  try {
    console.log('提交预约数据:', {
      expertId: selectedExpert.value.id,
      userId: userStore.user.id,
      serviceType: appointmentForm.value.serviceType,
      appointmentTime: appointmentForm.value.appointmentTime,
      phone: appointmentForm.value.phone,
      address: appointmentForm.value.address,
      description: appointmentForm.value.description
    })

    const res = await expertApi.createAppointment({
      expert: {
        id: selectedExpert.value.id
      },
      user: {
        id: userStore.user.id
      },
      serviceType: appointmentForm.value.serviceType,
      appointmentTime: appointmentForm.value.appointmentTime,
      contactPhone: appointmentForm.value.phone,
      address: appointmentForm.value.address,
      problemDesc: appointmentForm.value.description
    })

    console.log('预约提交成功:', res.data)
    message.success('预约提交成功，专家将在24小时内联系您')
    showAppointmentModal.value = false
  } catch (error) {
    console.error('预约提交失败:', error)
    message.error('预约提交失败：' + (error.message || '请重试'))
  } finally {
    submitting.value = false
  }
}

const isDateDisabled = (ts) => {
  // 禁用过去的日期
  return ts < Date.now()
}
</script>

<style scoped>
.expert-container {
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 24px;
}

.page-header h2 {
  font-size: 28px;
  color: #333;
  margin-bottom: 8px;
}

.page-header p {
  color: #666;
  font-size: 16px;
}

.expert-card {
  height: 100%;
}

.expert-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.expert-info h3 {
  margin: 0 0 4px 0;
  font-size: 18px;
  color: #333;
}

.expert-title {
  color: #666;
  font-size: 14px;
  margin: 0 0 8px 0;
}

.expert-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #666;
}

.expert-details h4 {
  font-size: 14px;
  color: #333;
  margin: 16px 0 8px 0;
}

.expert-details p {
  color: #666;
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
}

.service-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.service-price {
  color: #18a058;
  font-weight: 600;
}

@media (max-width: 768px) {
  .n-grid {
    grid-template-columns: repeat(1, 1fr) !important;
  }
  
  .expert-header {
    flex-direction: column;
    text-align: center;
  }
}
</style>