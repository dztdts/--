<template>
  <div class="category-page page-container">
    <h2 class="page-title">分类与标签</h2>

    <div class="section">
      <h3>文章分类</h3>
      <div class="category-grid">
        <div
          v-for="cat in categories"
          :key="cat.id"
          class="category-card"
          :class="{ active: selectedCategory === cat.id }"
          @click="selectCategory(cat.id)"
        >
          <h4>{{ cat.name }}</h4>
          <p>{{ cat.description }}</p>
          <span class="count">{{ getCategoryCount(cat.id) }} 篇文章</span>
        </div>
      </div>
    </div>

    <div class="section">
      <h3>标签云</h3>
      <div class="tag-cloud">
        <el-tag
          v-for="tag in tags"
          :key="tag.id"
          :type="selectedTag === tag.id ? '' : 'info'"
          size="large"
          class="cloud-tag"
          @click="selectTag(tag.id)"
        >
          {{ tag.name }} ({{ getTagCount(tag.id) }})
        </el-tag>
      </div>
    </div>

    <div v-if="filteredArticles.length > 0" class="section">
      <h3>{{ filterTitle }} 的文章</h3>
      <ArticleCard v-for="article in filteredArticles" :key="article.id" :article="article" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ArticleCard from '@/components/ArticleCard.vue'
import { useCategoryStore } from '@/stores/category'
import { getArticles } from '@/api/article'
import { getAllUsers } from '@/api/user'

const categoryStore = useCategoryStore()

const categories = computed(() => categoryStore.categories)
const tags = computed(() => categoryStore.tags)

const selectedCategory = ref('')
const selectedTag = ref('')
const filteredArticles = ref([])
const allArticles = ref([])
const users = ref([])

onMounted(async () => {
  await categoryStore.fetchAll()
  const res = await getArticles({ pageSize: 100 })
  allArticles.value = res.records
  users.value = await getAllUsers()
})

function getCategoryCount(categoryId) {
  return allArticles.value.filter(a => a.categoryId === categoryId).length
}

function getTagCount(tagId) {
  return allArticles.value.filter(a => a.tags && a.tags.includes(tagId)).length
}

const filterTitle = computed(() => {
  if (selectedCategory.value) {
    const cat = categories.value.find(c => c.id === selectedCategory.value)
    return cat ? `「${cat.name}」分类下` : ''
  }
  if (selectedTag.value) {
    const tag = tags.value.find(t => t.id === selectedTag.value)
    return tag ? `「${tag.name}」标签` : ''
  }
  return ''
})

async function selectCategory(categoryId) {
  selectedCategory.value = selectedCategory.value === categoryId ? '' : categoryId
  selectedTag.value = ''
  await loadFiltered()
}

async function selectTag(tagId) {
  selectedTag.value = selectedTag.value === tagId ? '' : tagId
  selectedCategory.value = ''
  await loadFiltered()
}

async function loadFiltered() {
  if (!selectedCategory.value && !selectedTag.value) {
    filteredArticles.value = []
    return
  }
  const res = await getArticles({
    pageSize: 100,
    categoryId: selectedCategory.value || undefined,
    tagId: selectedTag.value || undefined
  })
  filteredArticles.value = res.records.map(article => {
    const category = categories.value.find(c => c.id === article.categoryId)
    const author = users.value.find(u => u.id === article.authorId)
    const tagNamesList = (article.tags || []).map(tagId => {
      const tag = tags.value.find(t => t.id === tagId)
      return tag ? tag.name : ''
    }).filter(Boolean)
    return {
      ...article,
      categoryName: category?.name || '',
      authorName: author?.username || '匿名',
      tagNames: tagNamesList
    }
  })
}
</script>

<style lang="scss" scoped>
.page-title { font-size: 24px; margin-bottom: 24px; }
.section {
  margin-bottom: 32px;
  h3 { font-size: 18px; margin-bottom: 16px; color: #303133; }
}
.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}
.category-card {
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s;
  &:hover { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); }
  &.active { border-color: #409eff; background: #ecf5ff; }
  h4 { font-size: 16px; margin-bottom: 8px; }
  p { font-size: 13px; color: #909399; margin-bottom: 8px; }
  .count { font-size: 12px; color: #409eff; }
}
.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  .cloud-tag { cursor: pointer; }
}
</style>
