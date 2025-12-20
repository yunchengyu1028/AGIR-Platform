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
        <n-button type="primary">编辑资料</n-button>
      </div>
      <div class="stat-card">
        <h3>统计数据</h3>
        <p>查看咨询统计</p>
        <n-button type="primary">查看统计</n-button>
      </div>
    </div>
  </div>
</template>

<script setup>
// 专家首页组件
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