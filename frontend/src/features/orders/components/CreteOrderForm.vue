<script setup lang="ts">
import { ref } from 'vue';
import { useOrderStore } from '../stores/order';
import { storeToRefs } from 'pinia';

const dialog = ref(false)
const createForm = ref({
    product_name: "",
    quantity: 1,
    due_date: "",
})

const orderStore = useOrderStore();

const { loading } = storeToRefs(orderStore)

const OpenDialog = () => {
    createForm.value = {
        product_name: "",
        quantity: 1,
        due_date: "",
    }

    dialog.value = true
}

const handleCreate = async () => {
    const { product_name, quantity, due_date } = createForm.value
    if (product_name && quantity && due_date) {
        await orderStore.createOrder(createForm.value)
        dialog.value = false
    }
}

</script>

<template>
    <div class="d-flex justify-end py-3 pe-3">
        <v-btn color="primary" type="button" @click="OpenDialog()">
            Create Order
        </v-btn>
    </div>

    <v-dialog v-model="dialog">
        <v-card title="Create Order">
            <v-card-text>
                <v-form @submit.prevent="handleCreate">
                    <v-text-field v-model="createForm.product_name" label="Product Name" :rules="[
                        value => !!value || 'Please fill product name',
                    ]" />

                    <v-number-input v-model="createForm.quantity" label="Quantity" :min="1" :step="1" :rules="[
                        value => !!value || 'Please select quantity',
                    ]" />

                    <v-date-input v-model="createForm.due_date" label="Due Date" :min="new Date()" :rules="[
                        value => !!value || 'Please select due date',
                    ]" />

                    <div class="d-flex justify-end ga-2 mt-4">
                        <v-btn variant="text" @click="dialog = false">
                            Cancel
                        </v-btn>

                        <v-btn color="primary" type="submit" :loading="loading">
                            Submit
                        </v-btn>
                    </div>
                </v-form>
            </v-card-text>
        </v-card>
    </v-dialog>
</template>