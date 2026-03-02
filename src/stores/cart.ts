import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  selected: boolean
  emoji?: string
}

const CART_STORAGE_KEY = 'zenithmall_cart'

export const useCartStore = defineStore('cart', () => {
  const cartItems = ref<CartItem[]>(loadFromStorage())

  function loadFromStorage(): CartItem[] {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  }

  function saveToStorage() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems.value))
  }

  const cartCount = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const selectedItems = computed(() => {
    return cartItems.value.filter(item => item.selected)
  })

  const selectedCount = computed(() => {
    return selectedItems.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const totalPrice = computed(() => {
    return selectedItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })

  const isAllSelected = computed(() => {
    return cartItems.value.length > 0 && cartItems.value.every(item => item.selected)
  })

  const addItem = (item: Omit<CartItem, 'quantity' | 'selected'>) => {
    const existingIndex = cartItems.value.findIndex(i => i.id === item.id)
    
    if (existingIndex > -1) {
      cartItems.value[existingIndex].quantity += 1
    } else {
      cartItems.value.push({
        ...item,
        quantity: 1,
        selected: true
      })
    }
    
    saveToStorage()
  }

  const removeItem = (id: number) => {
    cartItems.value = cartItems.value.filter(item => item.id !== id)
    saveToStorage()
  }

  const updateQuantity = (id: number, quantity: number) => {
    const item = cartItems.value.find(i => i.id === id)
    if (item) {
      item.quantity = Math.max(1, quantity)
      saveToStorage()
    }
  }

  const toggleSelect = (id: number) => {
    const item = cartItems.value.find(i => i.id === id)
    if (item) {
      item.selected = !item.selected
      saveToStorage()
    }
  }

  const toggleSelectAll = () => {
    const newSelected = !isAllSelected.value
    cartItems.value.forEach(item => {
      item.selected = newSelected
    })
    saveToStorage()
  }

  const clearCart = () => {
    cartItems.value = []
    saveToStorage()
  }

  const clearSelected = () => {
    cartItems.value = cartItems.value.filter(item => !item.selected)
    saveToStorage()
  }

  return {
    cartItems,
    cartCount,
    selectedItems,
    selectedCount,
    totalPrice,
    isAllSelected,
    addItem,
    removeItem,
    updateQuantity,
    toggleSelect,
    toggleSelectAll,
    clearCart,
    clearSelected
  }
})
