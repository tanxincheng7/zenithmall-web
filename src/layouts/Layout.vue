<template>
  <div class="layout">
    <header class="header">
      <div class="header-content">
        <div class="logo">
          <span class="logo-icon">🌿</span>
          <span class="logo-text">ZenithMall</span>
        </div>
        <nav class="nav">
          <router-link to="/" class="nav-link" active-class="active">
            <span class="nav-icon">🏠</span>
            <span>首页</span>
          </router-link>
          <router-link to="/cart" class="nav-link" active-class="active">
            <span class="nav-icon">🛒</span>
            <span>购物车</span>
          </router-link>
        </nav>
        <div class="user-actions">
          <template v-if="isLoggedIn">
            <div class="user-info">
              <span class="user-avatar">{{ userInfo?.username?.charAt(0) || 'U' }}</span>
              <span class="user-welcome">欢迎，{{ userInfo?.username || '用户' }}</span>
            </div>
            <router-link to="/profile" class="user-link">个人中心</router-link>
            <span class="logout-btn" @click="handleLogout">退出</span>
          </template>
          <template v-else>
            <router-link to="/login" class="user-link">登录</router-link>
            <router-link to="/register" class="user-link register">注册</router-link>
          </template>
        </div>
      </div>
    </header>
    <div class="main-wrapper">
      <aside class="sidebar">
        <div class="sidebar-header">
          <span class="sidebar-icon">📦</span>
          <h3>商品分类</h3>
        </div>
        <ul class="category-list">
          <li v-for="category in categories" :key="category.id">
            <router-link :to="`/?category=${category.id}`" class="category-item" active-class="active">
              <span class="category-emoji">{{ category.emoji }}</span>
              <span>{{ category.name }}</span>
            </router-link>
          </li>
        </ul>
      </aside>
      <main class="main-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { storeToRefs } from 'pinia'

const router = useRouter()
const userStore = useUserStore()
const { isLoggedIn, userInfo } = storeToRefs(userStore)

const categories = [
  { id: 1, name: '数码产品', emoji: '📱' },
  { id: 2, name: '服装鞋帽', emoji: '👔' },
  { id: 3, name: '家居生活', emoji: '🏡' },
  { id: 4, name: '食品饮料', emoji: '🍎' },
  { id: 5, name: '美妆护肤', emoji: '💄' },
  { id: 6, name: '运动户外', emoji: '⚽' }
]

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
  box-shadow: var(--shadow-md);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  font-size: 28px;
}

.logo-text {
  font-size: 22px;
  font-weight: 700;
  color: white;
  letter-spacing: 0.5px;
}

.nav {
  display: flex;
  gap: 8px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  color: rgba(255, 255, 255, 0.9);
  border-radius: var(--radius-md);
  transition: all 0.2s;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.15);
  color: white;
}

.nav-link.active {
  background-color: rgba(255, 255, 255, 0.25);
  color: white;
}

.nav-icon {
  font-size: 18px;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background-color: rgba(255, 255, 255, 0.15);
  border-radius: var(--radius-md);
}

.user-welcome {
  color: white;
  font-weight: 500;
  font-size: 14px;
}

.user-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  color: rgba(255, 255, 255, 0.95);
  border-radius: var(--radius-md);
  transition: all 0.2s;
}

.user-link:hover {
  background-color: rgba(255, 255, 255, 0.15);
  color: white;
}

.user-link.register {
  background-color: white;
  color: var(--primary-color);
  font-weight: 600;
}

.user-link.register:hover {
  background-color: rgba(255, 255, 255, 0.95);
}

.user-avatar {
  width: 28px;
  height: 28px;
  background-color: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.logout-btn {
  padding: 8px 16px;
  color: rgba(255, 255, 255, 0.9);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s;
}

.logout-btn:hover {
  background-color: rgba(255, 255, 255, 0.15);
  color: white;
}

.main-wrapper {
  display: flex;
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  gap: 24px;
  padding: 24px;
}

.sidebar {
  width: 240px;
  background-color: var(--bg-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  padding: 20px;
  height: fit-content;
  position: sticky;
  top: 94px;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-color);
}

.sidebar-icon {
  font-size: 20px;
}

.sidebar-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.category-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.category-list li {
  margin-bottom: 4px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  color: var(--text-secondary);
  border-radius: var(--radius-md);
  transition: all 0.2s;
}

.category-item:hover {
  background-color: var(--bg-color);
  color: var(--text-primary);
}

.category-item.active {
  background-color: rgba(103, 194, 58, 0.1);
  color: var(--primary-color);
  font-weight: 500;
}

.category-emoji {
  font-size: 18px;
}

.main-content {
  flex: 1;
  background-color: var(--bg-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  padding: 32px;
}
</style>
