<template>
  <div class="product-detail">
    <h1>商品详情</h1>
    <div class="detail-content">
      <div class="product-image">{{ product.name.charAt(0) }}</div>
      <div class="product-info">
        <h2>{{ product.name }}</h2>
        <p class="price">¥{{ product.price }}</p>
        <p class="description">这是商品的详细描述信息...</p>
        <button @click="addToCart">加入购物车</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const product = {
  id: Number(route.params.id),
  name: `商品${route.params.id}`,
  price: 99
}

const addToCart = () => {
  console.log('加入购物车', product)
  router.push('/cart')
}
</script>

<style scoped>
.product-detail {
  padding: 20px;
}

.detail-content {
  display: flex;
  gap: 40px;
  margin-top: 20px;
}

.product-image {
  width: 400px;
  height: 400px;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 120px;
  color: #999;
  border-radius: 8px;
}

.product-info {
  flex: 1;
}

.product-info h2 {
  font-size: 24px;
  margin-bottom: 20px;
}

.price {
  color: #f56c6c;
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 20px;
}

.description {
  color: #666;
  margin-bottom: 30px;
  line-height: 1.6;
}

button {
  padding: 12px 40px;
  background-color: #f56c6c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}
</style>
