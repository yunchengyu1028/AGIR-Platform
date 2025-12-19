// 全局工具函数

/**
 * 格式化日期
 * @param {Date|string} date - 日期对象或日期字符串
 * @param {string} format - 日期格式，默认为 'YYYY-MM-DD HH:mm:ss'
 * @returns {string} 格式化后的日期字符串
 */
export const formatDate = (date, format = 'YYYY-MM-DD HH:mm:ss') => {
  const d = new Date(date)
  
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')
  
  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

/**
 * 格式化价格
 * @param {number|string} price - 价格
 * @param {number} decimals - 小数位数，默认为 2
 * @returns {string} 格式化后的价格字符串
 */
export const formatPrice = (price, decimals = 2) => {
  const num = parseFloat(price)
  if (isNaN(num)) return '0.00'
  return num.toFixed(decimals)
}

/**
 * 获取文件扩展名
 * @param {string} filename - 文件名
 * @returns {string} 文件扩展名
 */
export const getFileExtension = (filename) => {
  return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2)
}

/**
 * 防抖函数
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间，单位毫秒
 * @returns {Function} 防抖处理后的函数
 */
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * 节流函数
 * @param {Function} func - 要执行的函数
 * @param {number} limit - 时间限制，单位毫秒
 * @returns {Function} 节流处理后的函数
 */
export const throttle = (func, limit) => {
  let inThrottle
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

/**
 * 生成随机字符串
 * @param {number} length - 字符串长度，默认为 16
 * @returns {string} 随机字符串
 */
export const generateRandomString = (length = 16) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * 获取商品分类名称
 * @param {string} category - 分类代码
 * @returns {string} 分类名称
 */
export const getCategoryName = (category) => {
  const categoryMap = {
    'PESTICIDE': '农药',
    'FERTILIZER': '肥料',
    'TOOL': '工具',
    'SEED': '种子'
  }
  return categoryMap[category] || category
}

/**
 * 获取订单状态名称
 * @param {string} status - 状态代码
 * @returns {string} 状态名称
 */
export const getOrderStatusName = (status) => {
  const statusMap = {
    'PENDING': '待处理',
    'PAID': '已支付',
    'PICKUP': '待提货',
    'COMPLETED': '已完成',
    'CANCELLED': '已取消'
  }
  return statusMap[status] || status
}

/**
 * 获取预约状态名称
 * @param {string} status - 状态代码
 * @returns {string} 状态名称
 */
export const getAppointmentStatusName = (status) => {
  const statusMap = {
    'PENDING': '待确认',
    'CONFIRMED': '已确认',
    'COMPLETED': '已完成',
    'CANCELLED': '已取消'
  }
  return statusMap[status] || status
}

/**
 * 获取用户角色名称
 * @param {string} role - 角色代码
 * @returns {string} 角色名称
 */
export const getRoleName = (role) => {
  const roleMap = {
    'FARMER': '农户',
    'EXPERT': '专家',
    'ADMIN': '管理员'
  }
  return roleMap[role] || role
}