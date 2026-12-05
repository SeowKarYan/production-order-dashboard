<script setup lang="ts">
import { ref } from "vue";

import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import ErrorAlert from "@/components/ErrorAlert.vue";
import { storeToRefs } from "pinia";
import { getApiErrorMessage } from "@/services/api";

const authStore = useAuthStore();

const { loading } = storeToRefs(authStore)

const router = useRouter();

const email = ref(null);
const password = ref(null);
const error = ref("")
let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const onSubmit = async () => {
    if (email.value && password.value && emailRegex.test(email.value)) {
        let body = {
            email: email.value,
            password: password.value,
        };

        try {
            await authStore.login(body);
            router.push("/dashboard");
        }  catch (err) {
            error.value = getApiErrorMessage(err, 'Failed to login')
        }

    }
};
</script>

<template>
    <v-container fluid class="fill-height bg-blue-lighten-5 d-flex align-center justify-center" min-height="100vh">
        <v-card class="px-6 py-8 flex-grow-1" max-width="344">
            <ErrorAlert v-if="error" :text="error" />
            <v-card-title class="text-h5">Login</v-card-title>
            <v-form @submit.prevent="onSubmit">
                <v-text-field type="email" v-model="email" label="Email" :rules="[
                    value => !!value || 'Please fill in email address',
                    value => emailRegex.test(value) || 'Invalid email format'
                ]"></v-text-field>
                <v-text-field type="password" v-model="password" label="Password" :rules="[
                    value => !!value || 'Please fill in password',
                ]"></v-text-field>
                <v-btn class="mt-3" type="submit" color="primary" block :loading="loading">Login</v-btn>
            </v-form>
        </v-card>
    </v-container>
</template>
