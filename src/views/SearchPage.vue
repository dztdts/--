<template>
  <div class="search-page page-container">
    <h2 class="page-title">搜索文章</h2>
    <div class="search-bar">
      <el-input
        v-model="keyword"
        placeholder="输入关键词搜索文章..."
        size="large"
        clearable
        @keyup.enter="doSearch"
      >
        <template #prefix><el-icon><Search /></el-icon></template>
      </el-input>
    </div>

    <div class="filter-section">
      <div class="filter-row">
        <span class="filter-label">分类：</span>
        <el-select v-model="filterCategory" placeholder="全部分类" clearable style="width: 180px">
          <el-option v-for="cat in categories" :key="cat.id" :label="cat.name" :value="cat.id" />
        </el-select>
      </div>
      <div class="filter-row">
        <span class="filter-label">标签：</span>
        <el-select v-model="filterTag" placeholder="全部标签" clearable style="width: 180px">
          <el-option v-for="tag in tags" :key="tag.id" :label="tag.name" :value="tag.id" />
        </el-select>
      </div>
      <div class="filter-row">
        <span class="filter-label">时间：</span>
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY-MM-DD"
        />
      </div>
      <div class="filter-actions">
        <el-button type="primary" @click="doSearch">搜索</el-button>
        <el-button @click="resetFilters">重置</el-button>
      </div>
    </div>

    <div class="search-results">
      <p class="result-count" v-if="searched">找到 {{ resultList.length }} 篇文章</p>
      <ArticleCard v-for="article in resultList" :key="article.id" :article="article" />
      <el-empty v-if="searched && resultList.length === 0" description="未找到相关文章" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import ArticleCard from '@/components/ArticleCard.vue'
import { useCategoryStore } from '@/stores/category'
import { getArticles } from '@/api/article'
import { getAllUsers } from '@/api/user'

const route = useRoute()
const categoryStore = useCategoryStore()

const categories = ref([])
const tags = ref([])
const keyword = ref('')
const filterCategory = ref('')
const filterTag = ref('')
const dateRange = ref(null)
const resultList = ref([])
const searched = ref(false)
const users = ref([])

onMounted(async () => {
  await categoryStore.fetchAll()
  categories.value = categoryStore.categories
  tags.value = categoryStore.tags
  users.value = await getAllUsers()

  if (route.query.keyword) {
    keyword.value = route.query.keyword
    doSearch()
  }
})

async function doSearch() {
  searched.value = true
  const res = await getArticles({
    pageSize: 100,
    keyword: keyword.value || undefined,
    categoryId: filterCategory.value || undefined,
    tagId: filterTag.value || undefined
  })

  let list = res.records

  if (dateRange.value && dateRange.value.length === 2) {
    const [start, end] = dateRange.value
    list = list.filter(a => {
      const date = a.createdAt.split('T')[0]
      return date >= start && date <= end
    })
  }

  resultList.value = list.map(article => {
    const category = categories.value.find(c => c.id === article.categoryId)
    const author = users.value.find(u => u.id === article.authorId)
    const tagNamesList = (article.tags || []).map(tagId => {
      const tag = tags.value.find(t => t.id === tagId)
      return tag ? tag.name : ''
    }).filter(Boolean)
    return { ...article, categoryName: category?.name || '', authorName: author?.username || '匿名', tagNames: tagNamesList }
  })
}

function resetFilters() {
  keyword.value = ''
  filterCategory.value = ''
  filterTag.value = ''
  dateRange.value = null
  searched.value = false
  resultList.value = []
}

let timer = null
watch(keyword, () => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    if (keyword.value) doSearch()
  }, 500)
})
</script>

<style lang="scss" scoped>
.page-title { font-size: 24px; margin-bottom: 20px; }
.search-bar { margin-bottom: 20px; }
.filter-section {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 24px;
  border: 1px solid #e4e7ed;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
.filter-row {
  display: flex;
  align-items: center;
  gap: 8px;
  .filter-label { font-size: 14px; color: #606266; white-space: nowrap; }
}
.filter-actions {
  display: flex;
  gap: 8px;
  margin-left: auto;
}
.result-count {
  font-size: 14px;
  color: #909399;
  margin-bottom: 16px;
}
</style>
