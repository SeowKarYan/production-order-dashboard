<script setup lang="ts">
defineProps<{
  title: string;
}>();
</script>

<template>
  <v-toolbar color="primary">
    <v-toolbar-title :text="title"></v-toolbar-title>
  </v-toolbar>
</template>