<template>
  <div class="checkout">
    <h1>订单确认</h1>
    <div class="checkout-content">
      <div class="section">
        <h2>收货地址</h2>
        <div class="address-form">
          <div class="form-group">
            <label>收货人</label>
            <input v-model="address.name" type="text" placeholder="请输入收货人" />
          </div>
          <div class="form-group">
            <label>手机号</label>
            <input v-model="address.phone" type="text" placeholder="请输入手机号" />
          </div>
          <div class="form-group">
            <label>详细地址</label>
            <input v-model="address.detail" type="text" placeholder="请输入详细地址" />
          </div>
        </div>
      </div>
      <div class="section">
        <h2>商品清单</h2>
        <div class="order-items">
          <div v-for="item in orderItems" :key="item.id" class="order-item">
            <span>{{ item.name }}</span>
            <span>x{{ item.quantity }}</span>
            <span>¥{{ item.price * item.quantity }}</span>
          </div>
        </div>
        <div class="order-total">
          <span>总计: ¥{{ totalPrice }}</span>
        </div>
      </div>
      <button class="submit-btn" @click="submitOrder">提交订单</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const address = ref({
  name: '',
  phone: '',
  detail: ''
})

const orderItems = ref([
  { id: 1, name: '商品A', price: 99, quantity: 1 },
  { id: 2, name: '商品B', price: 199, quantity: 2 }
])

const totalPrice = computed(() => {
  return orderItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

const submitOrder = () => {
  console.log('提交订单', { address: address.value, items: orderItems.value })
  router.push('/orders')
}
</script>

<style scoped>
.checkout {
  padding: 20px;
}

.checkout-content {
  max-width: 800px;
  margin: 0 auto;
}

.section {
  margin-bottom: 30px;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.section h2 {
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 18px;
}

.address-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 500;
}

.form-group input {
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
}

.order-items {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}

.order-total {
  margin-top: 20px;
  text-align: right;
  font-size: 20px;
  font-weight: bold;
  color: #f56c6c;
}

.submit-btn {
  width: 100%;
  padding: 15px;
  background-color: #f56c6c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 18px;
}
</style>
