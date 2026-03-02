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
  padding: 24px;
}

.main-content {
  flex: 1;
  background-color: transparent;
}
</style>
