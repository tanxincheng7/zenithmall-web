import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/api/axios'
import type { ApiResponse, UserInfo, LoginData } from '@/types/api'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const userInfo = ref<UserInfo | null>(null)

  const isLoggedIn = computed(() => !!token.value)

  const setToken = (newToken: string) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  const setUserInfo = (info: UserInfo) => {
    userInfo.value = info
  }

  const login = async (username: string, password: string) => {
    try {
      const data = await api.post<ApiResponse<LoginData>>('member/v1/users/login', {
        username,
        password
      })
      
      if (data && data.success && data.data) {
        setToken(data.data.token)
        setUserInfo(data.data.user)
        return { success: true }
      } else {
        return { success: false, error: data?.message || '登录失败' }
      }
    } catch (error) {
      console.error('登录失败', error)
      return { success: false, error: '网络错误' }
    }
  }

  const register = async (username: string, email: string, phone: string, password: string) => {
    try {
      console.log('注册参数:', { username, email, phone, password })
      const data = await api.post<ApiResponse>('member/v1/users/register', {
        username,
        email,
        phone,
        password
      })
      
      console.log('注册响应:', data)
      if (data && data.success) {
        return { success: true }
      } else {
        return { success: false, error: data?.message || '注册失败' }
      }
    } catch (error) {
      console.error('注册失败', error)
      return { success: false, error: '网络错误' }
    }
  }

  const getUserInfo = async () => {
    if (!token.value) return
    
    try {
      const data = await api.get<ApiResponse<{ user: UserInfo }>>('member/v1/users/info')
      
      if (data && data.success && data.data?.user) {
        setUserInfo(data.data.user)
      }
    } catch (error) {
      console.error('获取用户信息失败', error)
    }
  }

  const logout = () => {
    token.value = null
    userInfo.value = null
    localStorage.removeItem('token')
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    setToken,
    setUserInfo,
    login,
    register,
    getUserInfo,
    logout
  }
})
