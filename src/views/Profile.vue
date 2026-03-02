<template>
  <div class="profile">
    <h1>个人中心</h1>
    <div class="profile-content">
      <div class="user-info">
        <div class="avatar">U</div>
        <div class="info">
          <h2>{{ user.name }}</h2>
          <p>{{ user.email }}</p>
        </div>
      </div>
      <div class="menu-list">
        <div class="menu-item" @click="goToOrders">
          <span>我的订单</span>
          <span>→</span>
        </div>
        <div class="menu-item">
          <span>收货地址</span>
          <span>→</span>
        </div>
        <div class="menu-item">
          <span>账户设置</span>
          <span>→</span>
        </div>
        <div class="menu-item">
          <span>帮助中心</span>
          <span>→</span>
        </div>
      </div>
      <button class="logout-btn" @click="handleLogout">退出登录</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const user = {
  name: '用户',
  email: 'user@example.com'
}

const goToOrders = () => {
  router.push('/orders')
}

const handleLogout = () => {
  console.log('退出登录')
  router.push('/login')
}
</script>

<style scoped>
.profile {
  padding: 20px;
}

.profile-content {
  max-width: 600px;
  margin: 0 auto;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  margin-bottom: 30px;
  color: white;
}

.avatar {
  width: 80px;
  height: 80px;
  background-color: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: bold;
}

.info h2 {
  margin: 0 0 8px 0;
  font-size: 24px;
}

.info p {
  margin: 0;
  opacity: 0.9;
}

.menu-list {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin-bottom: 30px;
}

.menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 20px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.3s;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:hover {
  background-color: #f5f7fa;
}

.logout-btn {
  width: 100%;
  padding: 15px;
  background-color: #f56c6c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}
</style>
