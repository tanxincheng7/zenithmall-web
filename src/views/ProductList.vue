<template>
  <div class="product-list">
    <CategoryNav />
    <div class="page-header">
      <h1>发现好物</h1>
      <p>精选商品，品质生活</p>
    </div>
    <div class="product-grid">
      <div v-for="product in products" :key="product.id" class="product-card" @click="goToDetail(product.id)">
        <div class="product-image">
          <span class="product-emoji">{{ product.emoji }}</span>
        </div>
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <p class="product-desc">{{ product.desc }}</p>
          <div class="product-footer">
            <span class="price">
              <span class="price-symbol">¥</span>
              <span class="price-value">{{ product.price }}</span>
            </span>
            <button class="cart-btn" @click.stop="addToCart(product)">
              <span>加入购物车</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import CategoryNav from '@/components/CategoryNav.vue'

const router = useRouter()
const cartStore = useCartStore()

const products = [
  { id: 1, name: '无线蓝牙耳机', desc: '高清音质，超长续航', price: 299, emoji: '🎧' },
  { id: 2, name: '智能手表', desc: '健康监测，运动追踪', price: 599, emoji: '⌚' },
  { id: 3, name: '便携充电宝', desc: '20000mAh，快充支持', price: 129, emoji: '🔋' },
  { id: 4, name: '机械键盘', desc: '青轴手感，背光设计', price: 359, emoji: '⌨️' },
  { id: 5, name: '护眼台灯', desc: '智能调光，呵护双眼', price: 199, emoji: '💡' },
  { id: 6, name: '空气净化器', desc: '高效过滤，清新空气', price: 899, emoji: '🌿' },
  { id: 7, name: '保温杯', desc: '304不锈钢，长效保温', price: 89, emoji: '🥤' },
  { id: 8, name: '运动水壶', desc: '大容量，食品级材质', price: 59, emoji: '🍶' }
]

const goToDetail = (id: number) => {
  router.push(`/product/${id}`)
}

const addToCart = (product: any) => {
  cartStore.addItem({
    id: product.id,
    name: product.name,
    price: product.price,
    emoji: product.emoji
  })
}
</script>

<style scoped>
.product-list {
  width: 100%;
}

.page-header {
  margin-bottom: 32px;
}

.page-header h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.page-header p {
  font-size: 15px;
  color: var(--text-muted);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
}

.product-card {
  background-color: var(--bg-white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-md);
  border-color: rgba(103, 194, 58, 0.2);
}

.product-image {
  width: 100%;
  height: 180px;
  background: linear-gradient(135deg, #f7faf5 0%, #e8f5e0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.product-emoji {
  font-size: 64px;
  transition: transform 0.3s;
}

.product-card:hover .product-emoji {
  transform: scale(1.1);
}

.product-info {
  padding: 20px;
}

.product-info h3 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-desc {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 16px;
  line-height: 1.5;
}

.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.price {
  display: flex;
  align-items: baseline;
  gap: 2px;
}

.price-symbol {
  font-size: 14px;
  color: var(--primary-color);
  font-weight: 600;
}

.price-value {
  font-size: 24px;
  color: var(--primary-color);
  font-weight: 700;
}

.cart-btn {
  padding: 8px 16px;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
  color: white;
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s;
}

.cart-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(103, 194, 58, 0.3);
}

.cart-btn:active {
  transform: scale(0.98);
}
</style>
