import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getCurrentUser, login as loginApi, logout as logoutApi, register as registerApi } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  const currentUser = ref(null)
  const isLoggedIn = computed(() => !!currentUser.value)

  async function fetchUser() {
    currentUser.value = await getCurrentUser()
  }

  async function login(username, password) {
    currentUser.value = await loginApi(username, password)
  }

  async function register(username, password) {
    currentUser.value = await registerApi(username, password)
  }

  async function logout() {
    await logoutApi()
    currentUser.value = null
  }

  function setUser(user) {
    currentUser.value = user
  }

  return { currentUser, isLoggedIn, fetchUser, login, register, logout, setUser }
})
