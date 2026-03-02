<template>
  <div class="category-nav">
    <div class="category-nav-container">
      <div class="category-left">
        <div v-if="loading" class="loading">加载中...</div>
        <template v-else>
          <div
            v-for="category in categories"
            :key="category.id"
            class="category-item"
            :class="{ active: selectedCategoryId === category.id }"
            @click="handleCategoryClick(category.id)"
          >
            <span class="category-icon">{{ category.icon || '📂' }}</span>
            <span class="category-name">{{ category.name }}</span>
            <span class="category-arrow">›</span>
          </div>
        </template>
      </div>

      <div class="category-right">
        <div v-if="loading" class="loading">加载中...</div>
        <template v-else-if="selectedCategory">
          <div v-if="selectedCategory.children && selectedCategory.children.length > 0">
            <div
              v-for="secondCategory in selectedCategory.children"
              :key="secondCategory.id"
              class="second-category"
            >
              <div class="second-category-title">{{ secondCategory.name }}</div>
              <div class="third-category-list">
                <router-link
                  v-for="thirdCategory in secondCategory.children"
                  :key="thirdCategory.id"
                  to="#"
                  class="third-category-item"
                  @click.prevent="handleThirdCategoryClick(thirdCategory)"
                >
                  {{ thirdCategory.name }}
                </router-link>
              </div>
            </div>
          </div>
          <div v-else class="empty-state">暂无子分类</div>
        </template>
        <div v-else class="empty-state">请选择分类</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useCategoryStore } from '@/stores/category'
import { storeToRefs } from 'pinia'
import type { Category } from '@/types/api'

const categoryStore = useCategoryStore()
const { categories, selectedCategoryId, selectedCategory, loading } = storeToRefs(categoryStore)

const handleCategoryClick = (id: number) => {
  categoryStore.setSelectedCategoryId(id)
}

const handleThirdCategoryClick = (category: Category) => {
  console.log('点击三级分类:', category)
}

onMounted(() => {
  categoryStore.fetchCategories()
  // categoryStore.loadMockData()
})
</script>

<style scoped>
.category-nav {
  width: 100%;
  background-color: var(--bg-white);
  margin-bottom: 32px;
}

.category-nav-container {
  display: flex;
  height: 480px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
}

.category-left {
  width: 240px;
  background: linear-gradient(180deg, #f7faf5 0%, #ffffff 100%);
  border-right: 1px solid var(--border-color);
  overflow-y: auto;
}

.category-left::-webkit-scrollbar {
  width: 4px;
}

.category-left::-webkit-scrollbar-thumb {
  background-color: var(--border-color);
  border-radius: 2px;
}

.category-item {
  display: flex;
  align-items: center;
  padding: 14px 20px;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.category-item:hover {
  background-color: var(--bg-white);
}

.category-item.active {
  background-color: var(--bg-white);
  color: var(--primary-color);
  font-weight: 600;
}

.category-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, var(--primary-color) 0%, var(--primary-light) 100%);
}

.category-icon {
  font-size: 20px;
  margin-right: 10px;
  width: 24px;
  text-align: center;
}

.category-name {
  flex: 1;
  font-size: 14px;
}

.category-arrow {
  font-size: 16px;
  color: var(--text-muted);
  opacity: 0;
  transition: opacity 0.2s;
}

.category-item:hover .category-arrow,
.category-item.active .category-arrow {
  opacity: 1;
  color: var(--primary-color);
}

.category-right {
  flex: 1;
  padding: 24px 32px;
  overflow-y: auto;
  background-color: var(--bg-white);
}

.category-right::-webkit-scrollbar {
  width: 6px;
}

.category-right::-webkit-scrollbar-thumb {
  background-color: var(--border-color);
  border-radius: 3px;
}

.second-category {
  margin-bottom: 28px;
}

.second-category:last-child {
  margin-bottom: 0;
}

.second-category-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.second-category-title::before {
  content: '';
  width: 4px;
  height: 16px;
  background: linear-gradient(180deg, var(--primary-color) 0%, var(--primary-light) 100%);
  border-radius: 2px;
}

.third-category-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
}

.third-category-item {
  font-size: 14px;
  color: var(--text-secondary);
  padding: 8px 16px;
  border-radius: var(--radius-md);
  background-color: var(--bg-light);
  transition: all 0.2s;
  white-space: nowrap;
}

.third-category-item:hover {
  color: var(--primary-color);
  background-color: rgba(103, 194, 58, 0.1);
}

.loading,
.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--text-muted);
  font-size: 14px;
}
</style>
