<template>
  <div class="order-list">
    <h1>我的订单</h1>
    <div v-if="orders.length > 0" class="orders">
      <div v-for="order in orders" :key="order.id" class="order-card">
        <div class="order-header">
          <span class="order-id">订单号: {{ order.id }}</span>
          <span class="order-status" :class="order.status">{{ order.statusText }}</span>
        </div>
        <div class="order-items">
          <div v-for="item in order.items" :key="item.id" class="order-item">
            <span>{{ item.name }}</span>
            <span>x{{ item.quantity }}</span>
          </div>
        </div>
        <div class="order-footer">
          <span class="order-total">总计: ¥{{ order.total }}</span>
          <span class="order-time">{{ order.time }}</span>
        </div>
      </div>
    </div>
    <div v-else class="empty-orders">暂无订单</div>
  </div>
</template>

<script setup lang="ts">
const orders = [
  {
    id: '1234567890',
    status: 'paid',
    statusText: '已支付',
    items: [
      { id: 1, name: '商品A', price: 99, quantity: 1 }
    ],
    total: 99,
    time: '2024-01-01 10:00:00'
  },
  {
    id: '0987654321',
    status: 'delivered',
    statusText: '已完成',
    items: [
      { id: 2, name: '商品B', price: 199, quantity: 2 }
    ],
    total: 398,
    time: '2024-01-02 14:30:00'
  }
]
</script>

<style scoped>
.order-list {
  padding: 20px;
}

.orders {
  margin-top: 20px;
}

.order-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.order-id {
  color: #666;
}

.order-status {
  font-weight: bold;
}

.order-status.paid {
  color: #67c23a;
}

.order-status.delivered {
  color: #409eff;
}

.order-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 5px 0;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #f0f0f0;
}

.order-total {
  font-weight: bold;
  color: #f56c6c;
}

.order-time {
  color: #999;
  font-size: 14px;
}

.empty-orders {
  text-align: center;
  padding: 80px 0;
  color: #999;
  font-size: 18px;
}
</style>
