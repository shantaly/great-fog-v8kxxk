<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const username = ref('');
const password = ref('');

const handleLogin = () => {
  authStore.login(username.value, password.value);
  if (authStore.isAuthenticated) {
    router.push('/');
  } else {
    alert('Invalid credentials. Try admin/admin or user/user');
  }
};
</script>

<template>
  <div class="login">
    <h1>Login</h1>
    <form @submit.prevent="handleLogin">
      <div>
        <input v-model="username" placeholder="Username" type="text" />
        <small>Try: admin/admin or user/user</small>
      </div>
      <div>
        <input v-model="password" placeholder="Password" type="password" />
      </div>
      <button type="submit">Login</button>
    </form>
  </div>
</template>

<style scoped>
.login {
  padding: 2rem;
  max-width: 400px;
  margin: 0 auto;
}
input {
  display: block;
  width: 100%;
  padding: 0.5rem;
  margin: 0.5rem 0;
}
button {
  padding: 0.5rem 1rem;
  background: #42b983;
  color: white;
  border: none;
  cursor: pointer;
}
</style>
