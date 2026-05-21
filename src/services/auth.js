import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('msu_user') || 'null'))
  const token = ref(localStorage.getItem('msu_token') || null)

  const isLoggedIn = computed(() => !!token.value)
  const isStudent = computed(() => user.value?.role === 'student')
  const isAdmin = computed(() => user.value?.role === 'admin')

  function login(userData, authToken) {
    user.value = userData
    token.value = authToken
    localStorage.setItem('msu_user', JSON.stringify(userData))
    localStorage.setItem('msu_token', authToken)
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('msu_user')
    localStorage.removeItem('msu_token')
  }

  return { user, token, isLoggedIn, isStudent, isAdmin, login, logout }
})