import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCategories, getTags } from '@/api/category'

export const useCategoryStore = defineStore('category', () => {
  const categories = ref([])
  const tags = ref([])

  async function fetchCategories() {
    categories.value = await getCategories()
  }

  async function fetchTags() {
    tags.value = await getTags()
  }

  async function fetchAll() {
    await Promise.all([fetchCategories(), fetchTags()])
  }

  return { categories, tags, fetchCategories, fetchTags, fetchAll }
})
