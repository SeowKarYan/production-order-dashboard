<script setup lang="ts">
defineProps<{
  title: string;
}>();
</script>

<template>
  <v-toolbar color="primary">
    <v-btn icon="mdi-menu"></v-btn>
    <v-toolbar-title :text="title"></v-toolbar-title>
    <v-btn icon="mdi-export"></v-btn>
  </v-toolbar>
</template>