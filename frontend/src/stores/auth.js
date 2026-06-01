import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const token = ref(localStorage.getItem('token') || null)

  const isAuthenticated = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  const setAuth = (userData, tokenData) => {
    user.value = userData
    token.value = tokenData
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('token', tokenData)
  }

  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials)
    if (data.success) setAuth(data.data.user, data.data.token)
    return data
  }

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload)
    if (data.success) setAuth(data.data.user, data.data.token)
    return data
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  const fetchMe = async () => {
    try {
      const { data } = await api.get('/auth/me')
      if (data.success) {
        user.value = data.data.user
        localStorage.setItem('user', JSON.stringify(data.data.user))
      }
    } catch {
      logout()
    }
  }

  const updateProfile = async (payload) => {
    const { data } = await api.put('/auth/profile', payload)
    if (data.success) {
      user.value = data.data.user
      localStorage.setItem('user', JSON.stringify(data.data.user))
    }
    return data
  }

  return { user, token, isAuthenticated, isAdmin, login, register, logout, fetchMe, updateProfile }
})
