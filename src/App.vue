<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
import { useAuthStore } from './stores/auth';

const authStore = useAuthStore();
</script>

<template>
  <div id="app">
    <nav>
      <RouterLink to="/">Dashboard</RouterLink>
      <RouterLink to="/notifications">Notifications</RouterLink>
      <RouterLink to="/profile">Profile</RouterLink>
      <RouterLink to="/admin">Admin</RouterLink>
      <RouterLink to="/contact">Contact</RouterLink>
      <RouterLink to="/register">Register</RouterLink>

      <div class="auth-controls">
        <span v-if="authStore.user">{{ authStore.user.name }}</span>
        <button v-if="authStore.isAuthenticated" @click="authStore.logout">
          Logout
        </button>
        <RouterLink v-else to="/login">Login</RouterLink>
      </div>
    </nav>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
/* Same styles as before */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

nav {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #35495e;
  color: white;
  align-items: center;
  flex-wrap: wrap;
}

nav a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
}

nav a:hover,
nav a.router-link-active {
  background: #42b983;
}

.auth-controls {
  margin-left: auto;
  display: flex;
  gap: 1rem;
  align-items: center;
}

.auth-controls button {
  padding: 0.5rem 1rem;
  background: #ff4444;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

main {
  min-height: calc(100vh - 60px);
}
</style>
