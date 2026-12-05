<script setup lang="ts">
defineProps<{
  title: string;
}>();

import { useAuthStore } from "@/features/login/stores/auth";
import { useRouter } from "vue-router";

const authStore = useAuthStore();
const router = useRouter();

const logout = async () => {
  try {
    await authStore.logout()
    router.push("/");
  } catch (err) {

  }
}

</script>

<template>
  <v-toolbar color="primary">
    <v-toolbar-title :text="title"></v-toolbar-title>
    <v-btn icon="mdi-export" @click="logout"></v-btn>
  </v-toolbar>
</template>