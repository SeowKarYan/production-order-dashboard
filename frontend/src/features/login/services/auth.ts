import { api } from '@/services/api'
import type { loginRequest } from '../types/auth'

let baseURL = "/auth"

export async function loginApi(body: loginRequest) {
    const response = await api.post(`${baseURL}/login`, body)
    return response.data
}

export async function logoutApi() {
    const response = await api.post(`${baseURL}/logout`)
    return response.data
}