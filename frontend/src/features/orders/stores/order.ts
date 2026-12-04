import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { createOrdersRequest, Order, updateOrdersRequest } from '../types/order'
import { createOrdersApi, fetchOrdersApi, updateOrdersApi } from '../services/order'
import { getApiErrorMessage } from '@/services/api'

export const useOrderStore = defineStore('orders', () => {
  const orders = ref<Order[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchOrders = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await fetchOrdersApi()
      orders.value = response.data
    } catch (err) {
      error.value = getApiErrorMessage(err, 'Failed to fetch orders')
    } finally {
      loading.value = false
    }
  }

  const createOrder = async (data: createOrdersRequest) => {
    loading.value = true
    error.value = null

    try {
      await createOrdersApi(data)
      fetchOrders()
    } catch (err) {
      error.value = getApiErrorMessage(err, 'Failed to create orders')
    } finally {
      loading.value = false
    }
  }

  const updateOrder = async (id: string, data: updateOrdersRequest) => {
    loading.value = true
    error.value = null

    try {
      await updateOrdersApi(id, data)
      fetchOrders()
    } catch (err) {
      error.value = getApiErrorMessage(err, 'Failed to update orders')
    } finally {
      loading.value = false
    }
  }

  return {
    orders,
    loading,
    error,
    fetchOrders,
    createOrder,
    updateOrder,
  }
})