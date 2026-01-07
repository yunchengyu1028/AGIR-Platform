<template>
  <div class="planting-container">
    <n-space vertical size="large">
      <!-- 页面标题 -->
      <div class="page-header">
        <h2>📅 种植计划</h2>
        <p>科学规划种植，提高农业效益</p>
      </div>

      <!-- 添加计划按钮 -->
      <div class="action-bar">
        <n-button type="primary" @click="handleAddPlan">
          <template #icon>
            <n-icon><component :is="AddIcon" /></n-icon>
          </template>
          添加种植计划
        </n-button>
      </div>

      <!-- 计划列表 -->
      <n-grid :cols="2" :x-gap="16" :y-gap="16" responsive="screen">
        <n-gi v-for="plan in plantingPlans" :key="plan.id">
          <n-card hoverable class="plan-card">
            <template #header>
              <div class="plan-header">
                <h3>{{ plan.cropName }}</h3>
                <n-tag :type="getPlanStatusType(plan.status)">
                  {{ plan.status === 1 ? '进行中' : '已结束' }}
                </n-tag>
              </div>
            </template>
            
            <n-space vertical size="small">
              <div class="plan-info">
                <n-icon><component :is="CalendarIcon" /></n-icon>
                <span>种植日期：{{ formatDate(plan.plantingDate) }}</span>
              </div>
              
              <div class="plan-info" v-if="plan.expectedHarvest">
                <n-icon><component :is="TimeIcon" /></n-icon>
                <span>预计收获：{{ formatDate(plan.expectedHarvest) }}</span>
              </div>
              
              <div class="plan-info" v-if="plan.area">
                <n-icon><component :is="LeafIcon" /></n-icon>
                <span>种植面积：{{ plan.area }}</span>
              </div>
              
              <div class="plan-progress">
                <n-progress 
                  :percentage="calculateProgress(plan)" 
                  :status="plan.status === 1 ? 'default' : 'success'"
                />
                <span class="progress-text">
                  {{ plan.status === 1 ? '进行中' : '已完成' }}
                </span>
              </div>
            </n-space>
            
            <template #action>
              <n-space>
                <n-button size="small" type="primary" @click="editPlan(plan)">
                  编辑
                </n-button>
                <n-popconfirm @positive-click="deletePlan(plan.id)">
                  <template #trigger>
                    <n-button size="small" type="error">删除</n-button>
                  </template>
                  确定要删除这个种植计划吗？
                </n-popconfirm>
              </n-space>
            </template>
          </n-card>
        </n-gi>
      </n-grid>

      <!-- 空状态 -->
      <n-empty v-if="plantingPlans.length === 0" description="暂无种植计划">
        <template #extra>
          <n-button size="small" @click="handleAddPlan">
            创建第一个计划
          </n-button>
        </template>
      </n-empty>
    </n-space>

    <!-- 添加/编辑计划对话框 -->
    <n-modal v-model:show="showAddModal" preset="dialog" title="种植计划" @close="handleModalClose">
      <template #header>
        <div>{{ editingPlan ? '编辑' : '添加' }}种植计划</div>
      </template>
      
      <n-form ref="planFormRef" :model="planForm" :rules="planRules">
        <n-form-item label="作物名称" path="cropName">
          <n-input v-model:value="planForm.cropName" placeholder="请输入作物名称" />
        </n-form-item>
        
        <n-form-item label="种植日期" path="plantingDate">
          <n-date-picker
            v-model:value="planForm.plantingDate"
            type="date"
            placeholder="请选择种植日期"
            @update:value="handlePlantingDateChange"
          />
        </n-form-item>

        <n-form-item label="预计收获日期" path="expectedHarvest">
          <n-date-picker
            v-model:value="planForm.expectedHarvest"
            type="date"
            placeholder="请选择预计收获日期"
            @update:value="handleExpectedHarvestChange"
          />
        </n-form-item>
        
        <n-form-item label="种植面积" path="area">
          <n-input v-model:value="planForm.area" placeholder="如：5亩、2公顷" />
        </n-form-item>
        
        <n-form-item label="备注" path="notes">
          <n-input 
            v-model:value="planForm.notes"
            type="textarea"
            placeholder="种植要点、注意事项等"
            :rows="3"
          />
        </n-form-item>
      </n-form>
      
      <template #action>
        <n-space>
          <n-button @click="showAddModal = false">取消</n-button>
          <n-button type="primary" @click="handleSubmitPlan" :loading="submitting">
            {{ editingPlan ? '更新' : '添加' }}
          </n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useMessage } from 'naive-ui'
import { 
  AddCircleOutline as AddIcon,
  CalendarOutline as CalendarIcon,
  TimeOutline as TimeIcon,
  LeafOutline as LeafIcon
} from '@vicons/ionicons5'
import { plantingApi } from '@/api/planting'
import { useUserStore } from '@/stores/user'

const message = useMessage()
const userStore = useUserStore()

const plantingPlans = ref([])
const loading = ref(false)

const showAddModal = ref(false)
const editingPlan = ref(null)
const submitting = ref(false)
const planFormRef = ref(null)

const planForm = ref({
  cropName: '',
  plantingDate: null,
  expectedHarvest: null,
  area: '',
  notes: ''
})

const planRules = {
  cropName: { required: true, message: '请输入作物名称', trigger: 'blur' },
  plantingDate: {
    required: true,
    message: '请选择种植日期',
    trigger: ['change', 'blur'],
    validator: (rule, value) => {
      console.log('种植日期校验器被调用，value:', value, 'type:', typeof value)
      if (!value) {
        return new Error('请选择种植日期')
      }
      return true
    }
  },
  area: { required: true, message: '请输入种植面积', trigger: 'blur' }
}

const loadPlantingPlans = async () => {
  if (!userStore.user?.id) {
    message.error('请先登录')
    return
  }

  loading.value = true
  try {
    const res = await plantingApi.getPlantingPlans({ userId: userStore.user.id })
    console.log('种植计划数据:', res.data)
    plantingPlans.value = res.data
  } catch (error) {
    console.error('获取种植计划失败:', error)
    message.error('获取种植计划失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadPlantingPlans()
})

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('zh-CN')
}

const getPlanStatusType = (status) => {
  return status === 1 ? 'success' : 'default'
}

const calculateProgress = (plan) => {
  if (plan.status === 0) return 100

  const now = new Date()
  const plantingDate = new Date(plan.plantingDate)
  const harvestDate = new Date(plan.expectedHarvest)

  if (now < plantingDate) return 0
  if (now > harvestDate) return 100

  const totalDays = harvestDate - plantingDate
  const passedDays = now - plantingDate

  return Math.round((passedDays / totalDays) * 100)
}

const resetForm = () => {
  editingPlan.value = null
  planForm.value = {
    cropName: '',
    plantingDate: null,
    expectedHarvest: null,
    area: '',
    notes: ''
  }
}

const handleAddPlan = () => {
  resetForm()
  showAddModal.value = true
}

const handleModalClose = () => {
  resetForm()
}

const editPlan = (plan) => {
  editingPlan.value = plan
  planForm.value = {
    cropName: plan.cropName,
    plantingDate: plan.plantingDate ? new Date(plan.plantingDate).getTime() : null,
    expectedHarvest: plan.expectedHarvest ? new Date(plan.expectedHarvest).getTime() : null,
    area: plan.area,
    notes: plan.recommendations || ''
  }
  showAddModal.value = true
}

const handlePlantingDateChange = (value) => {
  console.log('种植日期变化:', value, 'type:', typeof value)
  planForm.value.plantingDate = value
  console.log('表单中的种植日期:', planForm.value.plantingDate)
}

const handleExpectedHarvestChange = (value) => {
  console.log('预计收获日期变化:', value, 'type:', typeof value)
  planForm.value.expectedHarvest = value
  console.log('表单中的预计收获日期:', planForm.value.expectedHarvest)
}

const deletePlan = async (planId) => {
  try {
    await plantingApi.deletePlantingPlan(planId)
    message.success('删除成功')
    loadPlantingPlans()
  } catch (error) {
    console.error('删除种植计划失败:', error)
    message.error('删除失败')
  }
}

const handleSubmitPlan = async () => {
  if (!userStore.user?.id) {
    message.error('请先登录')
    return
  }

  // 手动触发表单校验
  try {
    await planFormRef.value?.validate()
  } catch (error) {
    console.log('表单校验失败:', error)
    return
  }

  submitting.value = true

  try {
    const planData = {
      user: {
        id: userStore.user.id
      },
      cropName: planForm.value.cropName,
      plantingDate: planForm.value.plantingDate ? new Date(planForm.value.plantingDate).toISOString() : null,
      expectedHarvest: planForm.value.expectedHarvest ? new Date(planForm.value.expectedHarvest).toISOString() : null,
      area: planForm.value.area,
      reminders: planForm.value.notes,
      status: 1
    }

    console.log('提交种植计划数据:', planData)

    if (editingPlan.value) {
      await plantingApi.updatePlantingPlan(editingPlan.value.id, planData)
      message.success('更新成功')
    } else {
      await plantingApi.createPlantingPlan(planData)
      message.success('添加成功')
    }

    showAddModal.value = false
    editingPlan.value = null
    planForm.value = {
      cropName: '',
      plantingDate: null,
      expectedHarvest: null,
      area: '',
      notes: ''
    }
    loadPlantingPlans()
  } catch (error) {
    console.error('提交种植计划失败:', error)
    message.error('操作失败：' + (error.message || '请重试'))
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.planting-container {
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

.action-bar {
  display: flex;
  justify-content: flex-end;
}

.plan-card {
  height: 100%;
}

.plan-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.plan-header h3 {
  margin: 0;
  color: #333;
}

.plan-info {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
  font-size: 14px;
}

.plan-progress {
  margin-top: 16px;
}

.progress-text {
  font-size: 12px;
  color: #666;
  margin-top: 4px;
  display: block;
}

@media (max-width: 768px) {
  .n-grid {
    grid-template-columns: repeat(1, 1fr) !important;
  }
}
</style>