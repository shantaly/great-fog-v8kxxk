<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
const greeting = ref('Welcome to the Dashboard!');
</script>

<template>
  <div class="dashboard">
    <h1>{{ greeting }}</h1>
    <p v-if="authStore.user">Hello, {{ authStore.user.name }}!</p>
    <p>Role: {{ authStore.user?.role || 'Guest' }}</p>
  </div>
</template>

<style scoped>
.dashboard {
  padding: 2rem;
}
</style>
