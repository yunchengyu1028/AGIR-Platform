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
              <n-avatar 
                :size="80" 
                :src="expert.avatar"
                :fallback-src="'https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg'"
              />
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
              <n-space>
                <n-button type="primary" @click="handleAppointment(expert)">
                  预约咨询
                </n-button>
                <n-button @click="handleViewProfile(expert)">
                  查看详情
                </n-button>
              </n-space>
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

const message = useMessage()

const experts = ref([
  {
    id: 1,
    name: '张教授',
    title: '农业技术推广研究员',
    avatar: 'https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg',
    rating: 4.9,
    reviewCount: 156,
    specialties: ['水稻病虫害', '玉米种植', '土壤改良'],
    experience: '从事农业技术推广工作20余年，擅长水稻、玉米等主要粮食作物的病虫害防治',
    services: [
      { name: '在线咨询', price: 50 },
      { name: '现场指导', price: 200 }
    ]
  },
  {
    id: 2,
    name: '李专家',
    title: '植物保护高级工程师',
    avatar: 'https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg',
    rating: 4.8,
    reviewCount: 89,
    specialties: ['蔬菜病虫害', '有机种植', '生物防治'],
    experience: '专注于蔬菜病虫害防治研究15年，倡导绿色防控技术',
    services: [
      { name: '在线咨询', price: 60 },
      { name: '现场指导', price: 250 }
    ]
  },
  {
    id: 3,
    name: '王老师',
    title: '果树栽培专家',
    avatar: 'https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg',
    rating: 4.7,
    reviewCount: 203,
    specialties: ['果树病虫害', '果园管理', '品种改良'],
    experience: '果树栽培技术专家，指导果农科学种植，提高果品质量',
    services: [
      { name: '在线咨询', price: 80 },
      { name: '现场指导', price: 300 }
    ]
  },
  {
    id: 4,
    name: '陈工程师',
    title: '农业机械化专家',
    avatar: 'https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg',
    rating: 4.6,
    reviewCount: 67,
    specialties: ['农机操作', '设备维护', '智能农业'],
    experience: '农业机械化推广专家，帮助农户提高生产效率',
    services: [
      { name: '在线咨询', price: 40 },
      { name: '现场指导', price: 180 }
    ]
  }
])

const showAppointmentModal = ref(false)
const selectedExpert = ref(null)
const submitting = ref(false)

const appointmentForm = ref({
  serviceType: null,
  appointmentTime: null,
  phone: '',
  address: '',
  description: ''
})

const appointmentRules = {
  serviceType: { required: true, message: '请选择服务类型', trigger: 'change' },
  appointmentTime: { required: true, message: '请选择预约时间', trigger: 'change' },
  phone: { required: true, message: '请输入联系电话', trigger: 'blur' },
  address: { required: true, message: '请输入服务地址', trigger: 'blur' },
  description: { required: true, message: '请描述遇到的问题', trigger: 'blur' }
}

const serviceOptions = [
  { label: '在线咨询', value: 'online' },
  { label: '现场指导', value: 'onsite' }
]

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

const handleViewProfile = (expert) => {
  message.info(`查看 ${expert.name} 的详细资料`)
}

const handleSubmitAppointment = async () => {
  submitting.value = true
  
  try {
    // 模拟提交预约
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    message.success('预约提交成功，专家将在24小时内联系您')
    showAppointmentModal.value = false
  } catch (error) {
    message.error('预约提交失败，请重试')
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