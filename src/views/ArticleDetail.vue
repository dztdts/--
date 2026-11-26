<template>
  <div class="article-detail page-container">
    <div v-if="article" class="detail-layout">
      <div class="article-main">
        <div class="article-header">
          <h1>{{ article.title }}</h1>
          <div class="article-meta">
            <span class="author">{{ authorName }}</span>
            <span class="date">{{ formatDateTime(article.createdAt) }}</span>
            <span v-if="article.categoryName" class="category">{{ article.categoryName }}</span>
            <div v-if="isAuthor" class="actions">
              <el-button type="primary" size="small" @click="router.push(`/edit/${article.id}`)">编辑</el-button>
              <el-popconfirm title="确定删除该文章吗？" @confirm="handleDelete">
                <template #reference>
                  <el-button type="danger" size="small">删除</el-button>
                </template>
              </el-popconfirm>
            </div>
          </div>
          <div class="tags" v-if="tagNames.length">
            <TagList :tags="tagNames" :clickable="false" />
          </div>
        </div>
        <div class="article-content markdown-body" v-html="renderedContent"></div>
      </div>

      <div class="comment-section">
        <h3>评论 ({{ comments.length }})</h3>
        <div v-if="userStore.isLoggedIn" class="comment-form">
          <el-input
            v-model="commentText"
            type="textarea"
            :rows="3"
            placeholder="写下你的评论..."
          />
          <el-button type="primary" @click="handleComment" :disabled="!commentText.trim()" style="margin-top: 8px">
            发表评论
          </el-button>
        </div>
        <div v-else class="login-tip">
          请先 <router-link to="/login">登录</router-link> 后再发表评论
        </div>
        <div class="comment-list">
          <div v-for="comment in comments" :key="comment.id" class="comment-item">
            <div class="comment-header">
              <el-avatar :size="36">{{ getUserName(comment.userId)?.charAt(0)?.toUpperCase() }}</el-avatar>
              <div class="comment-info">
                <span class="comment-author">{{ getUserName(comment.userId) }}</span>
                <span class="comment-date">{{ formatDate(comment.createdAt) }}</span>
              </div>
              <el-button
                v-if="userStore.currentUser?.id === comment.userId"
                type="danger"
                size="small"
                text
                @click="handleDeleteComment(comment.id)"
              >
                删除
              </el-button>
            </div>
            <p class="comment-content">{{ comment.content }}</p>
          </div>
          <el-empty v-if="comments.length === 0" description="暂无评论" />
        </div>
      </div>
    </div>
    <el-empty v-else description="文章不存在" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { marked } from 'marked'
import TagList from '@/components/TagList.vue'
import { useUserStore } from '@/stores/user'
import { useCategoryStore } from '@/stores/category'
import { getArticleById, deleteArticle } from '@/api/article'
import { getCommentsByArticle, createComment, deleteComment } from '@/api/comment'
import { getAllUsers } from '@/api/user'
import { formatDate, formatDateTime } from '@/utils/helpers'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const categoryStore = useCategoryStore()

const article = ref(null)
const comments = ref([])
const commentText = ref('')
const users = ref([])

const authorName = computed(() => {
  const user = users.value.find(u => u.id === article.value?.authorId)
  return user?.username || '匿名'
})

const tagNames = computed(() => {
  if (!article.value?.tags) return []
  return article.value.tags.map(tagId => {
    const tag = categoryStore.tags.find(t => t.id === tagId)
    return tag ? tag.name : ''
  }).filter(Boolean)
})

const isAuthor = computed(() => {
  return userStore.currentUser?.id === article.value?.authorId
})

const renderedContent = computed(() => {
  if (!article.value?.content) return ''
  return marked(article.value.content)
})

function getUserName(userId) {
  const user = users.value.find(u => u.id === userId)
  return user?.username || '匿名用户'
}

onMounted(async () => {
  await categoryStore.fetchAll()
  users.value = await getAllUsers()
  const id = route.params.id
  article.value = await getArticleById(id)
  if (article.value) {
    const cat = categoryStore.categories.find(c => c.id === article.value.categoryId)
    article.value.categoryName = cat?.name || ''
    comments.value = await getCommentsByArticle(id)
  }
})

async function handleComment() {
  if (!commentText.value.trim()) return
  await createComment({
    articleId: route.params.id,
    userId: userStore.currentUser.id,
    content: commentText.value
  })
  commentText.value = ''
  comments.value = await getCommentsByArticle(route.params.id)
  ElMessage.success('评论成功')
}

async function handleDelete() {
  await deleteArticle(article.value.id)
  ElMessage.success('删除成功')
  router.push('/')
}

async function handleDeleteComment(commentId) {
  await deleteComment(commentId)
  comments.value = await getCommentsByArticle(route.params.id)
  ElMessage.success('评论已删除')
}
</script>

<style lang="scss" scoped>
.detail-layout {
  max-width: 800px;
  margin: 0 auto;
}
.article-main {
  background: #fff;
  border-radius: 8px;
  padding: 32px;
  border: 1px solid #e4e7ed;
}
.article-header {
  margin-bottom: 24px;
  h1 { font-size: 28px; font-weight: 600; margin-bottom: 12px; }
  .article-meta {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 14px;
    color: #909399;
    margin-bottom: 12px;
    .author { font-weight: 500; color: #606266; }
    .category { background: #ecf5ff; color: #409eff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }
    .actions { margin-left: auto; display: flex; gap: 8px; }
  }
  .tags { margin-top: 8px; }
}
.comment-section {
  margin-top: 24px;
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  border: 1px solid #e4e7ed;
  h3 { font-size: 18px; margin-bottom: 16px; }
}
.login-tip {
  text-align: center;
  color: #909399;
  padding: 16px;
  a { color: #409eff; }
}
.comment-list {
  margin-top: 20px;
}
.comment-item {
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
  &:last-child { border-bottom: none; }
}
.comment-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
  .comment-info {
    display: flex;
    flex-direction: column;
    .comment-author { font-weight: 500; font-size: 14px; }
    .comment-date { font-size: 12px; color: #909399; }
  }
}
.comment-content {
  font-size: 14px;
  line-height: 1.6;
  color: #303133;
  padding-left: 48px;
}
</style>
