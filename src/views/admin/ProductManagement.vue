<template>
  <div class="product-management">
    <h1>商品管理</h1>
    <div class="product-actions">
      <n-button type="primary">添加商品</n-button>
      <n-input placeholder="搜索商品" style="width: 300px; margin-left: 20px;"></n-input>
    </div>
    <div class="product-table">
      <n-table :columns="columns" :data="products" :pagination="pagination" bordered>
        <template #body-cell-operation="{ row }">
          <div class="table-actions">
            <n-button size="small" type="primary">编辑</n-button>
            <n-button size="small" type="danger" style="margin-left: 8px;">删除</n-button>
          </div>
        </template>
      </n-table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 商品管理组件
const products = ref([])
const columns = ref([
  { title: '商品ID', key: 'id', width: 80 },
  { title: '商品名称', key: 'name', width: 200 },
  { title: '分类', key: 'category', width: 120 },
  { title: '价格', key: 'price', width: 100, render: (row) => `¥${row.price}` },
  { title: '库存', key: 'stock', width: 100 },
  { title: '销量', key: 'sales', width: 100 },
  { title: '状态', key: 'status', width: 100, render: (row) => {
    return row.status === 1 ? '上架' : '下架'
  }},
  { title: '创建时间', key: 'createTime', width: 200 },
  { title: '操作', key: 'operation', width: 150 }
])
const pagination = ref({
  pageSize: 10,
  showSizePicker: true,
  pageSizeOptions: ['10', '20', '50', '100']
})
</script>

<style scoped>
.product-management {
  padding: 20px;
}

.product-actions {
  display: flex;
  align-items: center;
  margin: 20px 0;
}

.product-table {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.table-actions {
  display: flex;
}
</style>