import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { expertApi } from '@/api/expert'

export const useExpertStore = defineStore('expert', () => {
  const experts = ref([])
  const expertDetail = ref(null)
  const appointments = ref([])
  const appointmentDetail = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // 获取专家列表
  const fetchExpertList = async (params = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await expertApi.getExpertList(params)
      experts.value = res
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '获取专家列表失败'
      return []
    } finally {
      loading.value = false
    }
  }

  // 获取专家详情
  const fetchExpertDetail = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await expertApi.getExpertDetail(id)
      expertDetail.value = res
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '获取专家详情失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 创建专家预约
  const createAppointment = async (appointmentData) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await expertApi.createAppointment(appointmentData)
      appointments.value.unshift(res)
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '创建预约失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 获取预约列表
  const fetchAppointmentList = async (params = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await expertApi.getAppointmentList(params)
      appointments.value = res
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '获取预约列表失败'
      return []
    } finally {
      loading.value = false
    }
  }

  // 获取预约详情
  const fetchAppointmentDetail = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await expertApi.getAppointmentDetail(id)
      appointmentDetail.value = res
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '获取预约详情失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 专家确认预约
  const confirmAppointment = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await expertApi.confirmAppointment(id)
      // 更新本地预约状态
      const appointment = appointments.value.find(a => a.id === id)
      if (appointment) {
        appointment.status = 'CONFIRMED'
      }
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '确认预约失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 完成服务
  const completeAppointment = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await expertApi.completeAppointment(id)
      // 更新本地预约状态
      const appointment = appointments.value.find(a => a.id === id)
      if (appointment) {
        appointment.status = 'COMPLETED'
      }
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '完成服务失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 取消预约
  const cancelAppointment = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await expertApi.cancelAppointment(id)
      // 更新本地预约状态
      const appointment = appointments.value.find(a => a.id === id)
      if (appointment) {
        appointment.status = 'CANCELLED'
      }
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '取消预约失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 提交专家评价
  const submitExpertReview = async (reviewData) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await expertApi.submitExpertReview(reviewData)
      return res
    } catch (err) {
      error.value = err.response?.data?.message || '提交评价失败'
      return false
    } finally {
      loading.value = false
    }
  }

  // 获取专家评价列表
  const fetchExpertReviews = async (expertId, params = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const res = await expertApi.getExpertReviews(expertId, params)
    } catch (err) {
      error.value = err.response?.data?.message || '获取评价列表失败'
      return []
    } finally {
      loading.value = false
    }
  }

  return {
    experts,
    expertDetail,
    appointments,
    appointmentDetail,
    loading,
    error,
    fetchExpertList,
    fetchExpertDetail,
    createAppointment,
    fetchAppointmentList,
    fetchAppointmentDetail,
    confirmAppointment,
    completeAppointment,
    cancelAppointment,
    submitExpertReview,
    fetchExpertReviews
  }
})
    } catch (err) {
      error.value = err.response?.data?.message || '获取评价列表失败'
      return []
    } finally {
      loading.value = false
    }
  }

  return {
    experts,
    expertDetail,
    appointments,
    appointmentDetail,
    loading,
    error,
    fetchExpertList,
    fetchExpertDetail,
    createAppointment,
    fetchAppointmentList,
    fetchAppointmentDetail,
    confirmAppointment,
    completeAppointment,
    cancelAppointment,
    submitExpertReview,
    fetchExpertReviews
  }
})