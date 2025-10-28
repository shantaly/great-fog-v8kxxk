<script setup lang="ts">
import { ref } from 'vue';

const adminData = ref({
  totalUsers: 150,
  activeUsers: 89,
  revenue: '$45,230',
});
</script>

<template>
  <div class="admin">
    <h1>Admin Panel</h1>
    <p>This page should only be accessible to admins!</p>
    <div class="stats">
      <div>Total Users: {{ adminData.totalUsers }}</div>
      <div>Active Users: {{ adminData.activeUsers }}</div>
      <div>Revenue: {{ adminData.revenue }}</div>
    </div>
  </div>
</template>

<style scoped>
.admin {
  padding: 2rem;
}
.stats {
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
}
</style>
