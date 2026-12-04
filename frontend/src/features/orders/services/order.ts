import { api } from '@/services/api'
import type { createOrdersRequest, updateOrdersRequest } from '../types/order'

let baseURL = "/orders"

export async function createOrdersApi(body: createOrdersRequest) {
    const response = await api.post(`${baseURL}`, body)
    return response.data
}

export async function fetchOrdersApi() {
    const response = await api.get(`${baseURL}`)
    return response.data
}

export async function updateOrdersApi(id: string, body: updateOrdersRequest) {
    const response = await api.patch(`${baseURL}/${id}`, body)
    return response.data
}