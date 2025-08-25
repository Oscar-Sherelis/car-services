import { defineNuxtPlugin, useRuntimeConfig } from "nuxt/app"

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase

  const api = {
    async get(endpoint: string, options = {}) {
      return await $fetch(`${apiBase}${endpoint}`, {
        method: 'GET',
        ...options
      })
    },

    async post(endpoint: string, data: any, options = {}) {
      return await $fetch(`${apiBase}${endpoint}`, {
        method: 'POST',
        body: data,
        ...options
      })
    },

    async put(endpoint: string, data: any, options = {}) {
      return await $fetch(`${apiBase}${endpoint}`, {
        method: 'PUT',
        body: data,
        ...options
      })
    },

    async delete(endpoint: string, options = {}) {
      return await $fetch(`${apiBase}${endpoint}`, {
        method: 'DELETE',
        ...options
      })
    }
  }

  return {
    provide: {
      api
    }
  }
})