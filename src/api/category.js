import { storage } from '@/utils/storage'

export function getCategories() {
  return Promise.resolve(storage.getList('categories'))
}

export function getCategoryById(id) {
  return Promise.resolve(storage.findById('categories', id))
}

export function getTags() {
  return Promise.resolve(storage.getList('tags'))
}

export function getTagById(id) {
  return Promise.resolve(storage.findById('tags', id))
}
