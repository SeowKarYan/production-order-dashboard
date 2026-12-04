<script setup lang="ts">
import { useOrderStore } from '../stores/order';
import { onMounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import ErrorAlert from '@/components/ErrorAlert.vue';
import type { Order } from '../types/order';

const headers = [
    { title: 'Order ID', key: 'id' },
    { title: 'Product Name', key: 'product_name' },
    { title: 'Quantity', key: 'quantity' },
    { title: 'Status', key: 'status' },
    { title: 'Due Date', key: 'due_date', value: (item: Order) => new Date(item.due_date).toLocaleDateString('en-GB') },
    { title: 'Actions', key: 'actions', sortable: false },
]

const dialog = ref(false)
const editForm = ref({
    id: "",
    status: 'Pending',
})

const OpenDialog = (order: Order) => {
    editForm.value = {
        id: order.id,
        status: order.status,
    }

    dialog.value = true
}

const handleUpdate = async () => {
    const { id, status } = editForm.value
    if (id && status) {
        await orderStore.updateOrder(id, { status })
        dialog.value = false
    }
}

const orderStore = useOrderStore();

const { orders, loading, error } = storeToRefs(orderStore)

onMounted(() => {
    orderStore.fetchOrders()
})

</script>

<template>
    <ErrorAlert v-if="error" :text="error" class="ma-3" />
    <v-data-table-virtual :headers="headers" :items="orders" height="400" item-key="id" :loading="loading" fixed-header>
        <template #item.actions="{ item }">
            <v-btn icon="mdi-pencil" size="small" variant="text" @click="OpenDialog(item)" />
        </template>
    </v-data-table-virtual>

    <v-dialog v-model="dialog">
        <v-card title="Edit Order">
            <v-card-text>
                <v-form @submit.prevent="handleUpdate">
                    <v-text-field v-model="editForm.id" label="Order ID" readonly />

                    <v-select v-model="editForm.status" label="Status" :items="['Pending', 'In Progress', 'Completed']"
                        :rules="[
                            value => !!value || 'Please select status',
                        ]" />

                    <div class="d-flex justify-end ga-2 mt-4">
                        <v-btn variant="text" @click="dialog = false">
                            Cancel
                        </v-btn>

                        <v-btn color="primary" type="submit" :loading="loading">
                            Save Changes
                        </v-btn>
                    </div>
                </v-form>
            </v-card-text>
        </v-card>
    </v-dialog>

</template>
