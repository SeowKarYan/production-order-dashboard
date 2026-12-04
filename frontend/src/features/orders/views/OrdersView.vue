<script setup lang="ts">
import Toolbar from '@/components/Toolbar.vue';
import OrderTable from '../components/OrderTable.vue';
import CreateOrderForm from '../components/CreteOrderForm.vue';
</script>

<template>
    <Toolbar title="Order Dashboard" />
    <CreateOrderForm />
    <OrderTable />
</template>
