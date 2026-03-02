<template>
  <div class="cart">
    <div class="page-header">
      <h1>购物车</h1>
      <p v-if="cartStore.cartCount > 0">共 {{ cartStore.cartCount }} 件商品</p>
    </div>
    <div v-if="cartStore.cartItems.length > 0" class="cart-list">
      <div class="select-all">
        <input type="checkbox" :checked="cartStore.isAllSelected" @change="cartStore.toggleSelectAll" />
        <span>全选</span>
      </div>
      <div v-for="item in cartStore.cartItems" :key="item.id" class="cart-item">
        <input type="checkbox" :checked="item.selected" @change="cartStore.toggleSelect(item.id)" />
        <div class="item-image">
          <span class="item-emoji">{{ item.emoji || '📦' }}</span>
        </div>
        <div class="item-info">
          <h3>{{ item.name }}</h3>
          <p class="price">¥{{ item.price }}</p>
        </div>
        <div class="item-quantity">
          <button @click="cartStore.updateQuantity(item.id, item.quantity - 1)" :disabled="item.quantity <= 1">-</button>
          <span>{{ item.quantity }}</span>
          <button @click="cartStore.updateQuantity(item.id, item.quantity + 1)">+</button>
        </div>
        <p class="item-total">¥{{ item.price * item.quantity }}</p>
        <button class="delete-btn" @click="cartStore.removeItem(item.id)">
          <span>🗑️</span>
        </button>
      </div>
    </div>
    <div v-else class="empty-cart">
      <span class="empty-icon">🛒</span>
      <p>购物车是空的</p>
      <router-link to="/" class="go-shopping">去逛逛</router-link>
    </div>
    <div class="cart-footer" v-if="cartStore.cartItems.length > 0">
      <button class="clear-btn" @click="cartStore.clearSelected" v-if="cartStore.selectedCount > 0">
        删除选中
      </button>
      <div class="footer-right">
        <p class="selected-info">已选 {{ cartStore.selectedCount }} 件</p>
        <p class="total">
          <span>合计：</span>
          <span class="total-price">¥{{ cartStore.totalPrice }}</span>
        </p>
        <button class="checkout-btn" @click="goToCheckout" :disabled="cartStore.selectedCount === 0">
          去结算
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const goToCheckout = () => {
  router.push('/checkout')
}
</script>

<style scoped>
.cart {
  width: 100%;
}

.page-header {
  margin-bottom: 24px;
}

.page-header h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.page-header p {
  font-size: 14px;
  color: var(--text-muted);
}

.select-all {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 16px;
  color: var(--text-secondary);
  font-size: 14px;
}

.select-all input {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.cart-list {
  margin-bottom: 24px;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background-color: var(--bg-white);
  border-radius: var(--radius-md);
  margin-bottom: 12px;
  transition: all 0.2s;
}

.cart-item:hover {
  box-shadow: var(--shadow-sm);
}

.cart-item input {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.item-image {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #f7faf5 0%, #e8f5e0 100%);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.item-emoji {
  font-size: 36px;
}

.item-info {
  flex: 1;
}

.item-info h3 {
  margin: 0 0 6px 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.price {
  color: var(--primary-color);
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: var(--bg-color);
  padding: 4px;
  border-radius: var(--radius-md);
}

.item-quantity button {
  width: 32px;
  height: 32px;
  border: none;
  background-color: var(--bg-white);
  cursor: pointer;
  border-radius: var(--radius-sm);
  font-size: 18px;
  transition: all 0.2s;
}

.item-quantity button:hover:not(:disabled) {
  background-color: var(--primary-color);
  color: white;
}

.item-quantity button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.item-quantity span {
  min-width: 40px;
  text-align: center;
  font-weight: 600;
}

.item-total {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary-color);
  min-width: 100px;
  text-align: right;
}

.delete-btn {
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  font-size: 20px;
  opacity: 0.6;
  transition: all 0.2s;
}

.delete-btn:hover {
  opacity: 1;
  transform: scale(1.1);
}

.empty-cart {
  text-align: center;
  padding: 80px 20px;
}

.empty-icon {
  font-size: 64px;
  display: block;
  margin-bottom: 16px;
}

.empty-cart p {
  color: var(--text-muted);
  font-size: 16px;
  margin-bottom: 24px;
}

.go-shopping {
  display: inline-block;
  padding: 12px 32px;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
  color: white;
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: all 0.2s;
}

.go-shopping:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(103, 194, 58, 0.3);
  color: white;
}

.cart-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background-color: var(--bg-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.clear-btn {
  padding: 10px 20px;
  background-color: #fff1f0;
  color: #f56c6c;
  border: none;
  border-radius: var(--radius-md);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.clear-btn:hover {
  background-color: #ffccc7;
}

.footer-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.selected-info {
  font-size: 14px;
  color: var(--text-secondary);
}

.total {
  font-size: 15px;
  color: var(--text-secondary);
}

.total-price {
  font-size: 28px;
  font-weight: 700;
  color: var(--primary-color);
  margin-left: 4px;
}

.checkout-btn {
  padding: 14px 40px;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.checkout-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(103, 194, 58, 0.3);
}

.checkout-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
