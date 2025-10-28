<script setup lang="ts">
import { ref } from 'vue';

const notifications = ref([
  { id: 1, message: 'Welcome to the app!', time: '2 min ago' },
  { id: 2, message: 'Your profile was updated', time: '1 hour ago' },
]);
</script>

<template>
  <div class="notifications">
    <h1>Notifications</h1>
    <div v-for="notif in notifications" :key="notif.id" class="notification">
      <p>{{ notif.message }}</p>
      <small>{{ notif.time }}</small>
    </div>
  </div>
</template>

<style scoped>
.notifications {
  padding: 2rem;
}
.notification {
  padding: 1rem;
  border: 1px solid #ddd;
  margin-bottom: 0.5rem;
  border-radius: 4px;
}
</style>
