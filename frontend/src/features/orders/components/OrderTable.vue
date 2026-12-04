<script setup lang="ts">
import { useOrderStore } from '../stores/order';
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import ErrorAlert from '@/components/ErrorAlert.vue';

const headers = [
    { title: 'Order ID', key: 'id' },
    { title: 'Product Name', key: 'product_name' },
    { title: 'Quantity', key: 'quantity' },
    { title: 'Status', key: 'status' },
    { title: 'Due Date', key: 'due_date' },
]

const orderStore = useOrderStore();

const { orders, loading, error } = storeToRefs(orderStore)

onMounted(() => {
    orderStore.fetchOrders()
})

</script>

<template>
    <ErrorAlert v-if="error" :text="error" class="ma-3" />
    <v-data-table-virtual :headers="headers" :items="orders" height="400" item-key="id" :loading="loading"
        fixed-header></v-data-table-virtual>
</template>
