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
          <n-empty description="注册功能开发中，请使用测试账号登录" />
        </n-tab-pane>
      </n-tabs>
    </n-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMessage } from 'naive-ui'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const message = useMessage()
const userStore = useUserStore()

const loading = ref(false)
const model = ref({
  username: '',
  password: '',
})

const rules = {
  username: { required: true, message: '请输入用户名', trigger: 'blur' },
  password: { required: true, message: '请输入密码', trigger: 'blur' },
}

const handleLogin = async () => {
  if (!model.value.username || !model.value.password) {
    message.warning('请填写完整信息')
    return
  }

  loading.value = true
  try {
    await userStore.login(model.value)
    message.success('登录成功')
    router.push('/')
  } catch (error) {
    message.error('登录失败')
  } finally {
    loading.value = false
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
