import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { loginApi, getProfileApi } from '../api/auth'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('access_token') || null)
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!token.value)

  async function login(email, password) {
    loading.value = true
    error.value = null
    try {
      const { data } = await loginApi(email, password)
      token.value = data.access_token
      localStorage.setItem('access_token', data.access_token)
      localStorage.setItem('refresh_token', data.refresh_token)
      await fetchProfile()
      return true
    } catch (err) {
      error.value = err.response?.data?.message || 'Login gagal. Periksa kredensial Anda.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function fetchProfile() {
    try {
      const { data } = await getProfileApi()
      user.value = data
    } catch {
      logout()
    }
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
  }

  return { token, user, loading, error, isAuthenticated, login, logout, fetchProfile }
})