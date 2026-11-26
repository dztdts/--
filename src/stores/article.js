import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getArticles, getArticleById } from '@/api/article'

export const useArticleStore = defineStore('article', () => {
  const articles = ref([])
  const currentArticle = ref(null)
  const total = ref(0)
  const page = ref(1)
  const pageSize = ref(10)
  const loading = ref(false)
  const filter = ref({ categoryId: '', tagId: '', keyword: '' })

  const totalPages = computed(() => Math.ceil(total.value / pageSize.value))

  async function fetchArticles() {
    loading.value = true
    try {
      const res = await getArticles({
        page: page.value,
        pageSize: pageSize.value,
        ...filter.value
      })
      articles.value = res.records
      total.value = res.total
    } finally {
      loading.value = false
    }
  }

  async function fetchArticle(id) {
    currentArticle.value = await getArticleById(id)
  }

  function setPage(p) {
    page.value = p
    fetchArticles()
  }

  function setFilter(f) {
    filter.value = { ...filter.value, ...f }
    page.value = 1
    fetchArticles()
  }

  function reset() {
    filter.value = { categoryId: '', tagId: '', keyword: '' }
    page.value = 1
    pageSize.value = 10
  }

  return { articles, currentArticle, total, page, pageSize, loading, totalPages, filter, fetchArticles, fetchArticle, setPage, setFilter, reset }
})
