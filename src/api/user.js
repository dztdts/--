import { storage } from '@/utils/storage'
import { generateId } from '@/utils/helpers'

const KEY = 'users'

export function login(username, password) {
  const users = storage.getList(KEY)
  const user = users.find(u => u.username === username && u.password === password)
  if (user) {
    const { password: _, ...safeUser } = user
    storage.set('current_user', safeUser)
    return Promise.resolve(safeUser)
  }
  return Promise.reject(new Error('用户名或密码错误'))
}

export function register(username, password) {
  const users = storage.getList(KEY)
  if (users.find(u => u.username === username)) {
    return Promise.reject(new Error('用户名已存在'))
  }
  const newUser = {
    id: generateId(),
    username,
    password,
    avatar: '',
    bio: '',
    createdAt: new Date().toISOString()
  }
  storage.pushItem(KEY, newUser)
  const { password: _, ...safeUser } = newUser
  storage.set('current_user', safeUser)
  return Promise.resolve(safeUser)
}

export function getCurrentUser() {
  return Promise.resolve(storage.get('current_user'))
}

export function updateUser(id, data) {
  const updated = storage.updateItem(KEY, id, data)
  if (updated) {
    const { password: _, ...safeUser } = updated
    storage.set('current_user', safeUser)
    return Promise.resolve(safeUser)
  }
  return Promise.reject(new Error('用户不存在'))
}

export function logout() {
  storage.remove('current_user')
  return Promise.resolve({ success: true })
}

export function getAllUsers() {
  const users = storage.getList(KEY).map(({ password, ...rest }) => rest)
  return Promise.resolve(users)
}
