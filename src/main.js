import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// 引入 Naive UI
import naive from 'naive-ui'

// 全局样式
import './assets/styles/main.css'

// 创建应用
const app = createApp(App)

// 使用插件
app.use(createPinia())
app.use(router)
app.use(naive)

// 挂载
app.mount('#app')