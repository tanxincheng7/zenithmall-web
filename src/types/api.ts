// API 响应类型定义
export interface UserInfo {
  id: number
  username: string
  email: string
  avatar?: string
}

export interface ApiResponse<T = any> {
  code: number
  success: boolean
  message: string
  data?: T
}

// 登录响应数据
export interface LoginData {
  token: string
  user: UserInfo
}

// 注册响应数据
export interface RegisterData {
  userId: number
}

// 登录请求参数
export interface LoginParams {
  username: string
  password: string
}

// 注册请求参数
export interface RegisterParams {
  username: string
  email: string
  phone: string
  password: string
}

// 商品分类类型定义
export interface Category {
  id: number
  name: string
  parentId: number
  level: number
  sort: number
  status: number
  icon?: string
  children?: Category[]
}

// 分类树响应数据
export type CategoryTreeData = Category[]
