<template>
  <div class="article-card" @click="router.push(`/article/${article.id}`)">
    <div class="card-header">
      <h3 class="title">{{ article.title }}</h3>
      <span v-if="article.categoryName" class="category">{{ article.categoryName }}</span>
    </div>
    <p class="summary">{{ article.summary || '暂无摘要' }}</p>
    <div class="card-footer">
      <div class="meta">
        <span class="author">{{ article.authorName || '匿名用户' }}</span>
        <span class="date">{{ formatDate(article.createdAt) }}</span>
      </div>
      <TagList v-if="article.tagNames && article.tagNames.length" :tags="article.tagNames" :clickable="false" />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import TagList from '@/components/TagList.vue'
import { formatDate } from '@/utils/helpers'

defineProps({
  article: { type: Object, required: true }
})

const router = useRouter()
</script>

<style lang="scss" scoped>
.article-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
  cursor: pointer;
  transition: box-shadow 0.2s;
  border: 1px solid #e4e7ed;
  &:hover { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); }
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  .title { font-size: 18px; font-weight: 600; color: #303133; flex: 1; }
  .category { font-size: 12px; color: #409eff; background: #ecf5ff; padding: 2px 8px; border-radius: 4px; margin-left: 12px; }
}
.summary {
  color: #606266;
  font-size: 14px;
  line-height: 1.8;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  .meta {
    display: flex;
    gap: 16px;
    font-size: 13px;
    color: #909399;
  }
}
</style>
