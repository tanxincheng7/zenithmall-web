import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/api/axios'
import type { ApiResponse, Category, CategoryTreeData } from '@/types/api'

const mockCategories: Category[] = [
  {
    id: 1,
    name: '数码产品',
    parentId: 0,
    level: 1,
    sort: 1,
    status: 1,
    icon: '📱',
    children: [
      {
        id: 11,
        name: '手机通讯',
        parentId: 1,
        level: 2,
        sort: 1,
        status: 1,
        children: [
          { id: 111, name: '智能手机', parentId: 11, level: 3, sort: 1, status: 1, children: [] },
          { id: 112, name: '老人手机', parentId: 11, level: 3, sort: 2, status: 1, children: [] },
          { id: 113, name: '游戏手机', parentId: 11, level: 3, sort: 3, status: 1, children: [] }
        ]
      },
      {
        id: 12,
        name: '电脑办公',
        parentId: 1,
        level: 2,
        sort: 2,
        status: 1,
        children: [
          { id: 121, name: '笔记本电脑', parentId: 12, level: 3, sort: 1, status: 1, children: [] },
          { id: 122, name: '平板电脑', parentId: 12, level: 3, sort: 2, status: 1, children: [] },
          { id: 123, name: '台式机', parentId: 12, level: 3, sort: 3, status: 1, children: [] },
          { id: 124, name: '显示器', parentId: 12, level: 3, sort: 4, status: 1, children: [] }
        ]
      },
      {
        id: 13,
        name: '数码配件',
        parentId: 1,
        level: 2,
        sort: 3,
        status: 1,
        children: [
          { id: 131, name: '蓝牙耳机', parentId: 13, level: 3, sort: 1, status: 1, children: [] },
          { id: 132, name: '移动电源', parentId: 13, level: 3, sort: 2, status: 1, children: [] },
          { id: 133, name: '手机壳', parentId: 13, level: 3, sort: 3, status: 1, children: [] },
          { id: 134, name: '数据线', parentId: 13, level: 3, sort: 4, status: 1, children: [] }
        ]
      }
    ]
  },
  {
    id: 2,
    name: '服饰鞋包',
    parentId: 0,
    level: 1,
    sort: 2,
    status: 1,
    icon: '👕',
    children: [
      {
        id: 21,
        name: '男装',
        parentId: 2,
        level: 2,
        sort: 1,
        status: 1,
        children: [
          { id: 211, name: 'T恤', parentId: 21, level: 3, sort: 1, status: 1, children: [] },
          { id: 212, name: '衬衫', parentId: 21, level: 3, sort: 2, status: 1, children: [] },
          { id: 213, name: '外套', parentId: 21, level: 3, sort: 3, status: 1, children: [] },
          { id: 214, name: '裤子', parentId: 21, level: 3, sort: 4, status: 1, children: [] }
        ]
      },
      {
        id: 22,
        name: '女装',
        parentId: 2,
        level: 2,
        sort: 2,
        status: 1,
        children: [
          { id: 221, name: '连衣裙', parentId: 22, level: 3, sort: 1, status: 1, children: [] },
          { id: 222, name: '半身裙', parentId: 22, level: 3, sort: 2, status: 1, children: [] },
          { id: 223, name: '卫衣', parentId: 22, level: 3, sort: 3, status: 1, children: [] },
          { id: 224, name: '毛衣', parentId: 22, level: 3, sort: 4, status: 1, children: [] }
        ]
      },
      {
        id: 23,
        name: '鞋靴',
        parentId: 2,
        level: 2,
        sort: 3,
        status: 1,
        children: [
          { id: 231, name: '运动鞋', parentId: 23, level: 3, sort: 1, status: 1, children: [] },
          { id: 232, name: '休闲鞋', parentId: 23, level: 3, sort: 2, status: 1, children: [] },
          { id: 233, name: '皮鞋', parentId: 23, level: 3, sort: 3, status: 1, children: [] },
          { id: 234, name: '靴子', parentId: 23, level: 3, sort: 4, status: 1, children: [] }
        ]
      },
      {
        id: 24,
        name: '箱包',
        parentId: 2,
        level: 2,
        sort: 4,
        status: 1,
        children: [
          { id: 241, name: '双肩包', parentId: 24, level: 3, sort: 1, status: 1, children: [] },
          { id: 242, name: '单肩包', parentId: 24, level: 3, sort: 2, status: 1, children: [] },
          { id: 243, name: '手提包', parentId: 24, level: 3, sort: 3, status: 1, children: [] },
          { id: 244, name: '钱包', parentId: 24, level: 3, sort: 4, status: 1, children: [] }
        ]
      }
    ]
  },
  {
    id: 3,
    name: '美妆护肤',
    parentId: 0,
    level: 1,
    sort: 3,
    status: 1,
    icon: '💄',
    children: [
      {
        id: 31,
        name: '护肤',
        parentId: 3,
        level: 2,
        sort: 1,
        status: 1,
        children: [
          { id: 311, name: '洁面乳', parentId: 31, level: 3, sort: 1, status: 1, children: [] },
          { id: 312, name: '爽肤水', parentId: 31, level: 3, sort: 2, status: 1, children: [] },
          { id: 313, name: '精华液', parentId: 31, level: 3, sort: 3, status: 1, children: [] },
          { id: 314, name: '面霜', parentId: 31, level: 3, sort: 4, status: 1, children: [] }
        ]
      },
      {
        id: 32,
        name: '彩妆',
        parentId: 3,
        level: 2,
        sort: 2,
        status: 1,
        children: [
          { id: 321, name: '口红', parentId: 32, level: 3, sort: 1, status: 1, children: [] },
          { id: 322, name: '粉底液', parentId: 32, level: 3, sort: 2, status: 1, children: [] },
          { id: 323, name: '眼影', parentId: 32, level: 3, sort: 3, status: 1, children: [] },
          { id: 324, name: '睫毛膏', parentId: 32, level: 3, sort: 4, status: 1, children: [] }
        ]
      },
      {
        id: 33,
        name: '个护',
        parentId: 3,
        level: 2,
        sort: 3,
        status: 1,
        children: [
          { id: 331, name: '洗发水', parentId: 33, level: 3, sort: 1, status: 1, children: [] },
          { id: 332, name: '沐浴露', parentId: 33, level: 3, sort: 2, status: 1, children: [] },
          { id: 333, name: '牙膏', parentId: 33, level: 3, sort: 3, status: 1, children: [] },
          { id: 334, name: '香水', parentId: 33, level: 3, sort: 4, status: 1, children: [] }
        ]
      }
    ]
  },
  {
    id: 4,
    name: '食品生鲜',
    parentId: 0,
    level: 1,
    sort: 4,
    status: 1,
    icon: '🍎',
    children: [
      {
        id: 41,
        name: '水果',
        parentId: 4,
        level: 2,
        sort: 1,
        status: 1,
        children: [
          { id: 411, name: '苹果', parentId: 41, level: 3, sort: 1, status: 1, children: [] },
          { id: 412, name: '橙子', parentId: 41, level: 3, sort: 2, status: 1, children: [] },
          { id: 413, name: '香蕉', parentId: 41, level: 3, sort: 3, status: 1, children: [] },
          { id: 414, name: '草莓', parentId: 41, level: 3, sort: 4, status: 1, children: [] }
        ]
      },
      {
        id: 42,
        name: '零食',
        parentId: 4,
        level: 2,
        sort: 2,
        status: 1,
        children: [
          { id: 421, name: '薯片', parentId: 42, level: 3, sort: 1, status: 1, children: [] },
          { id: 422, name: '饼干', parentId: 42, level: 3, sort: 2, status: 1, children: [] },
          { id: 423, name: '坚果', parentId: 42, level: 3, sort: 3, status: 1, children: [] },
          { id: 424, name: '糖果', parentId: 42, level: 3, sort: 4, status: 1, children: [] }
        ]
      },
      {
        id: 43,
        name: '饮料',
        parentId: 4,
        level: 2,
        sort: 3,
        status: 1,
        children: [
          { id: 431, name: '矿泉水', parentId: 43, level: 3, sort: 1, status: 1, children: [] },
          { id: 432, name: '果汁', parentId: 43, level: 3, sort: 2, status: 1, children: [] },
          { id: 433, name: '茶饮料', parentId: 43, level: 3, sort: 3, status: 1, children: [] },
          { id: 434, name: '碳酸饮料', parentId: 43, level: 3, sort: 4, status: 1, children: [] }
        ]
      }
    ]
  },
  {
    id: 5,
    name: '家居家装',
    parentId: 0,
    level: 1,
    sort: 5,
    status: 1,
    icon: '🏠',
    children: [
      {
        id: 51,
        name: '家具',
        parentId: 5,
        level: 2,
        sort: 1,
        status: 1,
        children: [
          { id: 511, name: '沙发', parentId: 51, level: 3, sort: 1, status: 1, children: [] },
          { id: 512, name: '床', parentId: 51, level: 3, sort: 2, status: 1, children: [] },
          { id: 513, name: '餐桌', parentId: 51, level: 3, sort: 3, status: 1, children: [] },
          { id: 514, name: '衣柜', parentId: 51, level: 3, sort: 4, status: 1, children: [] }
        ]
      },
      {
        id: 52,
        name: '家纺',
        parentId: 5,
        level: 2,
        sort: 2,
        status: 1,
        children: [
          { id: 521, name: '床上用品', parentId: 52, level: 3, sort: 1, status: 1, children: [] },
          { id: 522, name: '窗帘', parentId: 52, level: 3, sort: 2, status: 1, children: [] },
          { id: 523, name: '地毯', parentId: 52, level: 3, sort: 3, status: 1, children: [] },
          { id: 524, name: '毛巾', parentId: 52, level: 3, sort: 4, status: 1, children: [] }
        ]
      },
      {
        id: 53,
        name: '厨具',
        parentId: 5,
        level: 2,
        sort: 3,
        status: 1,
        children: [
          { id: 531, name: '锅具', parentId: 53, level: 3, sort: 1, status: 1, children: [] },
          { id: 532, name: '刀具', parentId: 53, level: 3, sort: 2, status: 1, children: [] },
          { id: 533, name: '餐具', parentId: 53, level: 3, sort: 3, status: 1, children: [] },
          { id: 534, name: '收纳', parentId: 53, level: 3, sort: 4, status: 1, children: [] }
        ]
      }
    ]
  },
  {
    id: 6,
    name: '母婴用品',
    parentId: 0,
    level: 1,
    sort: 6,
    status: 1,
    icon: '🍼',
    children: [
      {
        id: 61,
        name: '奶粉辅食',
        parentId: 6,
        level: 2,
        sort: 1,
        status: 1,
        children: [
          { id: 611, name: '婴儿奶粉', parentId: 61, level: 3, sort: 1, status: 1, children: [] },
          { id: 612, name: '辅食', parentId: 61, level: 3, sort: 2, status: 1, children: [] },
          { id: 613, name: '营养品', parentId: 61, level: 3, sort: 3, status: 1, children: [] }
        ]
      },
      {
        id: 62,
        name: '尿裤湿巾',
        parentId: 6,
        level: 2,
        sort: 2,
        status: 1,
        children: [
          { id: 621, name: '纸尿裤', parentId: 62, level: 3, sort: 1, status: 1, children: [] },
          { id: 622, name: '拉拉裤', parentId: 62, level: 3, sort: 2, status: 1, children: [] },
          { id: 623, name: '湿巾', parentId: 62, level: 3, sort: 3, status: 1, children: [] }
        ]
      },
      {
        id: 63,
        name: '玩具',
        parentId: 6,
        level: 2,
        sort: 3,
        status: 1,
        children: [
          { id: 631, name: '益智玩具', parentId: 63, level: 3, sort: 1, status: 1, children: [] },
          { id: 632, name: '积木', parentId: 63, level: 3, sort: 2, status: 1, children: [] },
          { id: 633, name: '玩偶', parentId: 63, level: 3, sort: 3, status: 1, children: [] },
          { id: 634, name: '童车', parentId: 63, level: 3, sort: 4, status: 1, children: [] }
        ]
      }
    ]
  }
]

export const useCategoryStore = defineStore('category', () => {
  const categories = ref<Category[]>([])
  const selectedCategoryId = ref<number | null>(null)
  const loading = ref(false)

  const selectedCategory = computed(() => {
    if (!selectedCategoryId.value) return null
    return categories.value.find(cat => cat.id === selectedCategoryId.value) || null
  })

  const setSelectedCategoryId = (id: number) => {
    selectedCategoryId.value = id
  }

  const fetchCategories = async () => {
    loading.value = true
    try {
      const data = await api.get<ApiResponse<CategoryTreeData>>('product/v1/categories/tree')
      if (data && data.success && data.data) {
        categories.value = data.data
        if (categories.value.length > 0) {
          selectedCategoryId.value = categories.value[0].id
        }
      }
    } catch (error) {
      console.error('获取分类数据失败，使用 mock 数据', error)
      categories.value = mockCategories
      if (categories.value.length > 0) {
        selectedCategoryId.value = categories.value[0].id
      }
    } finally {
      loading.value = false
    }
  }

  const loadMockData = () => {
    categories.value = mockCategories
    if (categories.value.length > 0) {
      selectedCategoryId.value = categories.value[0].id
    }
  }

  return {
    categories,
    selectedCategoryId,
    selectedCategory,
    loading,
    setSelectedCategoryId,
    fetchCategories,
    loadMockData
  }
})
