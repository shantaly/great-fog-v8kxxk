<script setup lang="ts">
import { ref } from 'vue';

const username = ref('');
const email = ref('');
const password = ref('');

const errors = ref<Record<string, string>>({});

const validateUsername = () => {
  if (!username.value) {
    errors.value.username = 'Username is required';
    return false;
  }
  if (username.value.length < 3) {
    errors.value.username = 'Username must be at least 3 characters';
    return false;
  }
  delete errors.value.username;
  return true;
};

const validateEmail = () => {
  if (!email.value) {
    errors.value.email = 'Email is required';
    return false;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    errors.value.email = 'Invalid email format';
    return false;
  }
  delete errors.value.email;
  return true;
};

const validatePassword = () => {
  if (!password.value) {
    errors.value.password = 'Password is required';
    return false;
  }
  if (password.value.length < 8) {
    errors.value.password = 'Password must be at least 8 characters';
    return false;
  }
  delete errors.value.password;
  return true;
};

const handleSubmit = () => {
  const isValid = validateUsername() && validateEmail() && validatePassword();

  if (isValid) {
    console.log('Registration submitted:', {
      username: username.value,
      email: email.value,
    });
    alert('Registration successful!');
  }
};
</script>

<template>
  <div class="form-container">
    <h1>Register</h1>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label>Username</label>
        <input
          v-model="username"
          @blur="validateUsername"
          type="text"
          placeholder="Choose a username"
        />
        <span v-if="errors.username" class="error">{{ errors.username }}</span>
      </div>

      <div class="form-group">
        <label>Email</label>
        <input
          v-model="email"
          @blur="validateEmail"
          type="email"
          placeholder="your@email.com"
        />
        <span v-if="errors.email" class="error">{{ errors.email }}</span>
      </div>

      <div class="form-group">
        <label>Password</label>
        <input
          v-model="password"
          @blur="validatePassword"
          type="password"
          placeholder="Min 8 characters"
        />
        <span v-if="errors.password" class="error">{{ errors.password }}</span>
      </div>

      <button type="submit">Register</button>
    </form>
  </div>
</template>

<style scoped>
.form-container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem;
}
.form-group {
  margin-bottom: 1.5rem;
}
label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}
input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}
.error {
  color: #ff4444;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: block;
}
button {
  background: #42b983;
  color: white;
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}
button:hover {
  background: #35a372;
}
</style>
