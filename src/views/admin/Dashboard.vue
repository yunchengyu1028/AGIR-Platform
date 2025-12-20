<template>
  <div class="admin-dashboard">
    <h1>管理员控制台</h1>
    <div class="admin-stats">
      <div class="stat-card">
        <h3>用户管理</h3>
        <p>管理平台所有用户</p>
        <n-button type="primary" @click="$router.push('/admin/users')">进入用户管理</n-button>
      </div>
      <div class="stat-card">
        <h3>商品管理</h3>
        <p>管理农资商品</p>
        <n-button type="primary" @click="$router.push('/admin/products')">进入商品管理</n-button>
      </div>
      <div class="stat-card">
        <h3>检测管理</h3>
        <p>管理病虫害检测记录</p>
        <n-button type="primary" @click="$router.push('/admin/detections')">进入检测管理</n-button>
      </div>
    </div>
  </div>
</template>

<script setup>
// 管理员首页组件
</script>

<style scoped>
.admin-dashboard {
  padding: 20px;
}

.admin-stats {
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