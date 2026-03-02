<template>
  <div class="register-page">
    <div class="register-container">
      <div class="register-header">
        <span class="logo-icon">🌿</span>
        <h1>创建账号</h1>
        <p>加入 ZenithMall，开启购物之旅</p>
      </div>
      <form @submit.prevent="handleRegister">
        <div v-if="error" class="error-message">
          {{ error }}
        </div>
        <div class="form-group">
          <label>用户名</label>
          <input v-model="username" type="text" placeholder="请输入用户名" />
        </div>
        <div class="form-group">
          <label>邮箱</label>
          <input v-model="email" type="email" placeholder="请输入邮箱" />
        </div>
        <div class="form-group">
          <label>手机号</label>
          <input v-model="phone" type="tel" placeholder="请输入手机号" />
        </div>
        <div class="form-group">
          <label>密码</label>
          <input v-model="password" type="password" placeholder="请输入密码" />
        </div>
        <div class="form-group">
          <label>确认密码</label>
          <input v-model="confirmPassword" type="password" placeholder="请再次输入密码" />
        </div>
        <button type="submit" :disabled="loading">
          {{ loading ? '注册中...' : '注册' }}
        </button>
      </form>
      <div class="register-footer">
        <span>已有账号？</span>
        <router-link to="/login">立即登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const error = ref('')

const handleRegister = async () => {
  error.value = ''
  
  const trimmedUsername = username.value?.trim() || ''
  const trimmedEmail = email.value?.trim() || ''
  const trimmedPhone = phone.value?.trim() || ''
  const trimmedPassword = password.value?.trim() || ''
  const trimmedConfirmPassword = confirmPassword.value?.trim() || ''
  
  if (!trimmedUsername) {
    error.value = '请输入用户名'
    return
  }
  
  if (!trimmedEmail) {
    error.value = '请输入邮箱'
    return
  }
  
  if (!trimmedPhone) {
    error.value = '请输入手机号'
    return
  }
  
  if (!trimmedPassword) {
    error.value = '请输入密码'
    return
  }
  
  if (!trimmedConfirmPassword) {
    error.value = '请确认密码'
    return
  }

  if (trimmedPassword !== trimmedConfirmPassword) {
    error.value = '两次输入的密码不一致'
    return
  }

  loading.value = true
  const result = await userStore.register(trimmedUsername, trimmedEmail, trimmedPhone, trimmedPassword)
  loading.value = false

  if (result.success) {
    router.push('/login')
  } else {
    error.value = result.error || '注册失败'
  }
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--bg-color) 0%, #e8f5e0 100%);
}

.register-container {
  width: 100%;
  max-width: 420px;
  padding: 40px;
  background-color: var(--bg-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.register-header {
  text-align: center;
  margin-bottom: 36px;
}

.logo-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 12px;
}

.register-header h1 {
  font-size: 26px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.register-header p {
  font-size: 14px;
  color: var(--text-muted);
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.form-group input {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: 15px;
  box-sizing: border-box;
  transition: all 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(103, 194, 58, 0.1);
}

button {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.2s;
}

button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(103, 194, 58, 0.3);
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.register-footer {
  text-align: center;
  margin-top: 28px;
  font-size: 14px;
  color: var(--text-secondary);
}

.register-footer a {
  color: var(--primary-color);
  font-weight: 500;
  margin-left: 4px;
}

.register-footer a:hover {
  text-decoration: underline;
}

.error-message {
  background-color: #fee;
  color: #c33;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
  font-size: 14px;
  text-align: center;
}
</style>
