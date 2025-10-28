<script setup lang="ts">
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
</script>

<template>
  <div class="profile">
    <h1>Profile</h1>
    <p v-if="authStore.user">
      <strong>Name:</strong> {{ authStore.user.name }}<br />
      <strong>ID:</strong> {{ authStore.user.id }}<br />
      <strong>Role:</strong> {{ authStore.user.role }}
    </p>
  </div>
</template>

<style scoped>
.profile {
  padding: 2rem;
}
</style>
