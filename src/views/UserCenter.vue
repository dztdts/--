<template>
  <div class="user-center page-container">
    <div class="user-header">
      <el-avatar :size="64">{{ userStore.currentUser?.username?.charAt(0)?.toUpperCase() }}</el-avatar>
      <div class="user-basic">
        <h2>{{ userStore.currentUser?.username }}</h2>
        <p>{{ userStore.currentUser?.bio || '这个人很懒，什么都没写' }}</p>
      </div>
    </div>

    <el-tabs v-model="activeTab">
      <el-tab-pane label="个人信息" name="profile">
        <div class="tab-content">
          <el-form :model="profileForm" label-width="80px" style="max-width: 500px">
            <el-form-item label="用户名">
              <el-input v-model="profileForm.username" disabled />
            </el-form-item>
            <el-form-item label="个人简介">
              <el-input v-model="profileForm.bio" type="textarea" :rows="3" placeholder="介绍一下自己..." />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleUpdateProfile">保存</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>

      <el-tab-pane label="我的文章" name="articles">
        <div class="tab-content">
          <div v-if="myArticles.length > 0">
            <div v-for="article in myArticles" :key="article.id" class="my-article-item">
              <div class="article-info">
                <h4 @click="router.push(`/article/${article.id}`)">{{ article.title }}</h4>
                <span class="date">{{ formatDate(article.createdAt) }}</span>
              </div>
              <div class="article-actions">
                <el-button size="small" @click="router.push(`/edit/${article.id}`)">编辑</el-button>
                <el-popconfirm title="确定删除吗？" @confirm="handleDeleteArticle(article.id)">
                  <template #reference>
                    <el-button size="small" type="danger">删除</el-button>
                  </template>
                </el-popconfirm>
              </div>
            </div>
          </div>
          <el-empty v-else description="还没有发布文章" />
        </div>
      </el-tab-pane>

      <el-tab-pane label="我的评论" name="comments">
        <div class="tab-content">
          <div v-if="myComments.length > 0">
            <div v-for="comment in myComments" :key="comment.id" class="my-comment-item">
              <div class="comment-info">
                <p class="comment-content">{{ comment.content }}</p>
                <div class="comment-meta">
                  <span class="date">{{ formatDate(comment.createdAt) }}</span>
                  <el-button type="danger" size="small" text @click="handleDeleteComment(comment.id)">删除</el-button>
                </div>
              </div>
            </div>
          </div>
          <el-empty v-else description="还没有发表评论" />
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { getArticlesByAuthor, deleteArticle } from '@/api/article'
import { getCommentsByUser, deleteComment } from '@/api/comment'
import { updateUser } from '@/api/user'
import { formatDate } from '@/utils/helpers'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const activeTab = ref('profile')
const profileForm = ref({ username: '', bio: '' })
const myArticles = ref([])
const myComments = ref([])

onMounted(async () => {
  profileForm.value = {
    username: userStore.currentUser?.username || '',
    bio: userStore.currentUser?.bio || ''
  }
  myArticles.value = await getArticlesByAuthor(userStore.currentUser.id)
  myComments.value = await getCommentsByUser(userStore.currentUser.id)
})

async function handleUpdateProfile() {
  await updateUser(userStore.currentUser.id, { bio: profileForm.value.bio })
  await userStore.fetchUser()
  ElMessage.success('保存成功')
}

async function handleDeleteArticle(id) {
  await deleteArticle(id)
  myArticles.value = await getArticlesByAuthor(userStore.currentUser.id)
  ElMessage.success('删除成功')
}

async function handleDeleteComment(id) {
  await deleteComment(id)
  myComments.value = await getCommentsByUser(userStore.currentUser.id)
  ElMessage.success('评论已删除')
}
</script>

<style lang="scss" scoped>
.user-header {
  display: flex;
  align-items: center;
  gap: 20px;
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 24px;
  border: 1px solid #e4e7ed;
  h2 { font-size: 22px; }
  p { color: #909399; font-size: 14px; }
}
.tab-content {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  border: 1px solid #e4e7ed;
}
.my-article-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
  &:last-child { border-bottom: none; }
  .article-info {
    h4 { cursor: pointer; &:hover { color: #409eff; } }
    .date { font-size: 12px; color: #909399; }
  }
  .article-actions { display: flex; gap: 8px; }
}
.my-comment-item {
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
  &:last-child { border-bottom: none; }
  .comment-content { font-size: 14px; margin-bottom: 8px; }
  .comment-meta {
    display: flex;
    align-items: center;
    gap: 16px;
    .date { font-size: 12px; color: #909399; }
  }
}
</style>
