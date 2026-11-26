<template>
  <div class="publish-page page-container">
    <div class="publish-card">
      <h2>{{ isEdit ? '编辑文章' : '发布文章' }}</h2>
      <el-form :model="form" label-width="80px" ref="formRef" :rules="rules">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入文章标题" />
        </el-form-item>
        <el-form-item label="分类" prop="categoryId">
          <el-select v-model="form.categoryId" placeholder="选择分类" style="width: 100%">
            <el-option
              v-for="cat in categoryStore.categories"
              :key="cat.id"
              :label="cat.name"
              :value="cat.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="标签">
          <el-select v-model="form.tags" multiple placeholder="选择标签" style="width: 100%">
            <el-option
              v-for="tag in categoryStore.tags"
              :key="tag.id"
              :label="tag.name"
              :value="tag.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="摘要">
          <el-input v-model="form.summary" type="textarea" :rows="2" placeholder="文章摘要（可选，不填则自动截取正文）" />
        </el-form-item>
        <el-form-item label="正文" prop="content">
          <el-input v-model="form.content" type="textarea" :rows="15" placeholder="支持 Markdown 语法" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="submitting">
            {{ isEdit ? '保存修改' : '发布文章' }}
          </el-button>
          <el-button @click="router.back()">取消</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCategoryStore } from '@/stores/category'
import { useUserStore } from '@/stores/user'
import { createArticle, updateArticle, getArticleById } from '@/api/article'
import { truncate } from '@/utils/helpers'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const categoryStore = useCategoryStore()
const userStore = useUserStore()

const isEdit = computed(() => route.name === 'Edit')
const formRef = ref(null)
const submitting = ref(false)

const form = ref({
  title: '',
  categoryId: '',
  tags: [],
  summary: '',
  content: ''
})

const rules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  categoryId: [{ required: true, message: '请选择分类', trigger: 'change' }],
  content: [{ required: true, message: '请输入正文', trigger: 'blur' }]
}

onMounted(async () => {
  await categoryStore.fetchAll()
  if (isEdit.value) {
    const article = await getArticleById(route.params.id)
    if (article) {
      form.value = {
        title: article.title,
        categoryId: article.categoryId,
        tags: article.tags || [],
        summary: article.summary || '',
        content: article.content
      }
    }
  }
})

async function handleSubmit() {
  try {
    await formRef.value.validate()
  } catch {
    return
  }

  submitting.value = true
  try {
    const data = {
      ...form.value,
      authorId: userStore.currentUser.id,
      summary: form.value.summary || truncate(form.value.content.replace(/[#*`\n]/g, ''), 100)
    }

    if (isEdit.value) {
      await updateArticle(route.params.id, data)
      ElMessage.success('修改成功')
    } else {
      await createArticle(data)
      ElMessage.success('发布成功')
    }
    router.push('/')
  } finally {
    submitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.publish-page {
  max-width: 800px;
  margin: 20px auto;
}
.publish-card {
  background: #fff;
  border-radius: 8px;
  padding: 32px;
  border: 1px solid #e4e7ed;
  h2 { margin-bottom: 24px; font-size: 22px; }
}
</style>
