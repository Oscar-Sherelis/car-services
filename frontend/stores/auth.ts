import { useNuxtApp, navigateTo } from 'nuxt/app'
import { defineStore } from 'pinia'
import { readonly, ref } from 'vue'

interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'worker' | 'client'
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const isLoggedIn = computed(() => !!token.value)

  const { $api } = useNuxtApp()

  const login = async (credentials: { email: string; password: string }) => {
    const response = await $api.post('/login', credentials)
    
    token.value = response.token
    user.value = response.user
    
    // Store in localStorage
    if (process.client) {
      localStorage.setItem('auth_token', response.token)
      localStorage.setItem('auth_user', JSON.stringify(response.user))
    }
  }

  const logout = async () => {
    if (token.value) {
      await $api.post('/logout')
    }
    
    token.value = null
    user.value = null
    
    if (process.client) {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
    }
    
    await navigateTo('/login')
  }

  const initAuth = () => {
    if (process.client) {
      const storedToken = localStorage.getItem('auth_token')
      const storedUser = localStorage.getItem('auth_user')
      
      if (storedToken && storedUser) {
        token.value = storedToken
        user.value = JSON.parse(storedUser)
      }
    }
  }

  return {
    user: readonly(user),
    token: readonly(token),
    isLoggedIn,
    login,
    logout,
    initAuth
  }
})

function computed(arg0: () => boolean) {
    throw new Error('Function not implemented.')
}
