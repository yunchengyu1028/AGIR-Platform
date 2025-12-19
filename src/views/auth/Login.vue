<template>
  <div class="login-container">
    <n-card class="login-card">
      <div class="header">
        <h2>🌾 智慧农业平台</h2>
        <p>病虫害防治 · 专家指导 · 农资直供</p>
      </div>

      <n-tabs default-value="login" size="large" justify-content="space-evenly">
        <n-tab-pane name="login" tab="登录">
          <n-form ref="formRef" :model="model" :rules="rules">
            <n-form-item path="username" label="用户名">
              <n-input v-model:value="model.username" placeholder="请输入手机号/用户名" />
            </n-form-item>
            <n-form-item path="password" label="密码">
              <n-input
                v-model:value="model.password"
                type="password"
                show-password-on="click"
                placeholder="请输入密码"
              />
            </n-form-item>
            <n-button type="primary" block size="large" @click="handleLogin" :loading="loading">
              登录
            </n-button>
          </n-form>
          
          <div class="demo-info">
            <n-alert type="info" title="演示账号">
              用户名：admin，密码：123456
            </n-alert>
          </div>
        </n-tab-pane>
        <n-tab-pane name="register" tab="注册">
          <n-form ref="registerFormRef" :model="registerModel" :rules="registerRules">
            <n-form-item path="username" label="用户名">
              <n-input v-model:value="registerModel.username" placeholder="请输入用户名" />
            </n-form-item>
            <n-form-item path="phone" label="手机号">
              <n-input v-model:value="registerModel.phone" placeholder="请输入手机号" />
            </n-form-item>
            <n-form-item path="password" label="密码">
              <n-input
                v-model:value="registerModel.password"
                type="password"
                show-password-on="click"
                placeholder="请输入密码，至少6位"
              />
            </n-form-item>
            <n-form-item path="confirmPassword" label="确认密码">
              <n-input
                v-model:value="registerModel.confirmPassword"
                type="password"
                show-password-on="click"
                placeholder="请再次输入密码"
              />
            </n-form-item>
            <n-button type="primary" block size="large" @click="handleRegister" :loading="registerLoading">
              注册
            </n-button>
          </n-form>
        </n-tab-pane>
      </n-tabs>
    </n-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useMessage } from 'naive-ui'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const message = useMessage()
const userStore = useUserStore()

// 登录表单
const formRef = ref()
const loading = ref(false)
const model = reactive({
  username: '',
  password: '',
})

const rules = {
  username: { required: true, message: '请输入用户名', trigger: 'blur' },
  password: { required: true, message: '请输入密码', trigger: 'blur' },
}

// 注册表单
const registerFormRef = ref()
const registerLoading = ref(false)
const registerModel = reactive({
  username: '',
  phone: '',
  password: '',
  confirmPassword: '',
})

const registerRules = {
  username: {
    required: true,
    message: '请输入用户名',
    trigger: 'blur',
  },
  phone: {
    required: true,
    message: '请输入手机号',
    trigger: 'blur',
    pattern: /^1[3-9]\d{9}$/,
    patternMessage: '请输入正确的手机号格式',
  },
  password: {
    required: true,
    message: '请输入密码',
    trigger: 'blur',
    min: 6,
    minMessage: '密码长度不能少于6位',
  },
  confirmPassword: {
    required: true,
    message: '请确认密码',
    trigger: 'blur',
    validator: (rule, value) => {
      if (!value || value === registerModel.password) {
        return true
      }
      return new Error('两次输入密码不一致')
    },
  },
}

// 登录
const handleLogin = async () => {
  if (!model.username || !model.password) {
    message.warning('请填写完整信息')
    return
  }

  loading.value = true
  try {
    await userStore.login(model)
    message.success('登录成功')
    router.push('/home') // 登录后跳转到首页
  } catch (error) {
    message.error('登录失败')
  } finally {
    loading.value = false
  }
}

// 注册
const handleRegister = async () => {
  if (!registerModel.username || !registerModel.phone || !registerModel.password || !registerModel.confirmPassword) {
    message.warning('请填写完整注册信息')
    return
  }

  if (registerModel.password !== registerModel.confirmPassword) {
    message.warning('两次输入密码不一致')
    return
  }

  registerLoading.value = true
  try {
    const success = await userStore.register({
      username: registerModel.username,
      phone: registerModel.phone,
      password: registerModel.password,
    })
    
    if (success) {
      message.success('注册成功，请登录')
      // 切换到登录标签页
      // 这里需要使用n-tabs的ref来切换，暂时先清空注册表单
      registerModel.username = ''
      registerModel.phone = ''
      registerModel.password = ''
      registerModel.confirmPassword = ''
    } else {
      message.error('注册失败')
    }
  } catch (error) {
    message.error('注册失败，请稍后重试')
  } finally {
    registerLoading.value = false
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f0f2f5;
  background-image: url('https://images.unsplash.com/photo-1625246333195-58197bd47d72?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80');
  background-size: cover;
}

.login-card {
  width: 400px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.header {
  text-align: center;
  margin-bottom: 24px;
}
.header h2 {
  color: #18a058;
  margin-bottom: 8px;
}

.demo-info {
  margin-top: 16px;
}
</style>
