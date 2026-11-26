import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

export function useAuth() {
  const userStore = useUserStore()
  const isLoggedIn = computed(() => userStore.isLoggedIn)
  const currentUser = computed(() => userStore.currentUser)

  function requireAuth() {
    return userStore.isLoggedIn
  }

  return { isLoggedIn, currentUser, requireAuth, userStore }
}
