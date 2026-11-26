import { storage } from '@/utils/storage'
import { generateId } from '@/utils/helpers'

const KEY = 'comments'

export function getCommentsByArticle(articleId) {
  const list = storage.getList(KEY).filter(c => c.articleId === articleId)
  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  return Promise.resolve(list)
}

export function createComment(data) {
  const comment = {
    ...data,
    id: generateId(),
    createdAt: new Date().toISOString()
  }
  storage.pushItem(KEY, comment)
  return Promise.resolve(comment)
}

export function deleteComment(id) {
  storage.removeItem(KEY, id)
  return Promise.resolve({ success: true })
}

export function getCommentsByUser(userId) {
  const list = storage.getList(KEY).filter(c => c.userId === userId)
  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  return Promise.resolve(list)
}
