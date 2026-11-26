const PREFIX = 'blog_'

export const storage = {
  get(key) {
    const data = localStorage.getItem(PREFIX + key)
    return data ? JSON.parse(data) : null
  },
  set(key, value) {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  },
  remove(key) {
    localStorage.removeItem(PREFIX + key)
  },
  getList(key) {
    return this.get(key) || []
  },
  pushItem(key, item) {
    const list = this.getList(key)
    list.push(item)
    this.set(key, list)
  },
  updateItem(key, id, updates) {
    const list = this.getList(key)
    const index = list.findIndex(item => item.id === id)
    if (index !== -1) {
      list[index] = { ...list[index], ...updates }
      this.set(key, list)
      return list[index]
    }
    return null
  },
  removeItem(key, id) {
    const list = this.getList(key)
    const newList = list.filter(item => item.id !== id)
    this.set(key, newList)
  },
  findById(key, id) {
    const list = this.getList(key)
    return list.find(item => item.id === id) || null
  }
}
