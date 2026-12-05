import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginApi, logoutApi } from '../services/auth'
import type { loginRequest } from '../types/auth'

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null)
    const loading = ref(false)

    const login = async (data: loginRequest) => {
        loading.value = true

        try {
            const response = await loginApi(data)
            user.value = response.data
        } finally {
            loading.value = false
        }
    }

    const logout = async () => {
        loading.value = true

        try {
            await logoutApi()
            user.value = null
        } finally {
            loading.value = false
        }
    }

    return {
        user,
        loading,
        login,
        logout
    }
})