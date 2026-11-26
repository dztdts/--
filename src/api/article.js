import { storage } from '@/utils/storage'
import { generateId } from '@/utils/helpers'

const KEY = 'articles'

export function getArticles({ page = 1, pageSize = 10, categoryId, tagId, keyword } = {}) {
  let list = storage.getList(KEY).filter(a => a.status === 'published')

  if (categoryId) list = list.filter(a => a.categoryId === categoryId)
  if (tagId) list = list.filter(a => a.tags && a.tags.includes(tagId))
  if (keyword) {
    const kw = keyword.toLowerCase()
    list = list.filter(a =>
      a.title.toLowerCase().includes(kw) ||
      (a.summary && a.summary.toLowerCase().includes(kw)) ||
      a.content.toLowerCase().includes(kw)
    )
  }

  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const total = list.length
  const records = list.slice((page - 1) * pageSize, page * pageSize)

  return Promise.resolve({ records, total, page, pageSize })
}

export function getArticleById(id) {
  return Promise.resolve(storage.findById(KEY, id))
}

export function createArticle(data) {
  const article = {
    ...data,
    id: generateId(),
    status: 'published',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  storage.pushItem(KEY, article)
  return Promise.resolve(article)
}

export function updateArticle(id, data) {
  const updated = storage.updateItem(KEY, id, { ...data, updatedAt: new Date().toISOString() })
  return Promise.resolve(updated)
}

export function deleteArticle(id) {
  storage.removeItem(KEY, id)
  return Promise.resolve({ success: true })
}

export function getArticlesByAuthor(authorId) {
  const list = storage.getList(KEY).filter(a => a.authorId === authorId)
  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  return Promise.resolve(list)
}
