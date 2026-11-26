<template>
  <div class="home-page page-container">
    <div class="page-layout">
      <div class="main-area">
        <div class="page-header">
          <h2>{{ currentCategoryName || '最新文章' }}</h2>
        </div>
        <div v-loading="articleStore.loading">
          <ArticleCard
            v-for="article in articleList"
            :key="article.id"
            :article="article"
          />
          <el-empty v-if="!articleStore.loading && articleList.length === 0" description="暂无文章" />
        </div>
        <div class="pagination-wrap" v-if="articleStore.total > 0">
          <el-pagination
            v-model:current-page="articleStore.page"
            :page-size="articleStore.pageSize"
            :total="articleStore.total"
            layout="prev, pager, next"
            @current-change="handlePageChange"
          />
        </div>
      </div>
      <aside class="sidebar">
        <div class="sidebar-card">
          <h3>文章分类</h3>
          <div class="category-list">
            <div
              class="category-item"
              :class="{ active: !selectedCategory }"
              @click="filterByCategory('')"
            >
              全部
            </div>
            <div
              v-for="cat in categories"
              :key="cat.id"
              class="category-item"
              :class="{ active: selectedCategory === cat.id }"
              @click="filterByCategory(cat.id)"
            >
              {{ cat.name }}
            </div>
          </div>
        </div>
        <div class="sidebar-card">
          <h3>热门标签</h3>
          <TagList :tags="tagNames" @select="filterByTag" />
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ArticleCard from '@/components/ArticleCard.vue'
import TagList from '@/components/TagList.vue'
import { useArticleStore } from '@/stores/article'
import { useCategoryStore } from '@/stores/category'
import { getAllUsers } from '@/api/user'

const articleStore = useArticleStore()
const categoryStore = useCategoryStore()

const selectedCategory = ref('')
const categories = computed(() => categoryStore.categories)
const tagNames = computed(() => categoryStore.tags.map(t => t.name))

const currentCategoryName = computed(() => {
  if (!selectedCategory.value) return ''
  const cat = categories.value.find(c => c.id === selectedCategory.value)
  return cat ? cat.name : ''
})

const users = ref([])

const articleList = computed(() => {
  return articleStore.articles.map(article => {
    const category = categories.value.find(c => c.id === article.categoryId)
    const author = users.value.find(u => u.id === article.authorId)
    const tagNamesList = (article.tags || []).map(tagId => {
      const tag = categoryStore.tags.find(t => t.id === tagId)
      return tag ? tag.name : ''
    }).filter(Boolean)
    return {
      ...article,
      categoryName: category?.name || '',
      authorName: author?.username || '匿名',
      tagNames: tagNamesList
    }
  })
})

onMounted(async () => {
  await categoryStore.fetchAll()
  users.value = await getAllUsers()
  articleStore.reset()
  articleStore.fetchArticles()
})

function filterByCategory(categoryId) {
  selectedCategory.value = categoryId
  articleStore.setFilter({ categoryId })
}

function filterByTag(tagName) {
  const tag = categoryStore.tags.find(t => t.name === tagName)
  if (tag) {
    articleStore.setFilter({ tagId: tag.id })
  }
}

function handlePageChange(p) {
  articleStore.setPage(p)
}
</script>

<style lang="scss" scoped>
.page-layout {
  display: flex;
  gap: 24px;
}
.main-area {
  flex: 1;
  min-width: 0;
}
.page-header {
  margin-bottom: 20px;
  h2 { font-size: 22px; color: #303133; }
}
.pagination-wrap {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}
.sidebar {
  width: 280px;
  flex-shrink: 0;
}
.sidebar-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  border: 1px solid #e4e7ed;
  h3 { font-size: 16px; margin-bottom: 12px; color: #303133; }
}
.category-list {
  .category-item {
    padding: 8px 12px;
    cursor: pointer;
    border-radius: 4px;
    font-size: 14px;
    color: #606266;
    transition: all 0.2s;
    &:hover { background: #f5f7fa; }
    &.active { background: #ecf5ff; color: #409eff; }
  }
}
</style>
