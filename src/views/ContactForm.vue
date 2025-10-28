<script setup lang="ts">
import { ref } from 'vue';

const name = ref('');
const email = ref('');
const message = ref('');

const errors = ref<Record<string, string>>({});

const validateName = () => {
  if (!name.value) {
    errors.value.name = 'Name is required';
    return false;
  }
  if (name.value.length < 2) {
    errors.value.name = 'Name must be at least 2 characters';
    return false;
  }
  delete errors.value.name;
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

const validateMessage = () => {
  if (!message.value) {
    errors.value.message = 'Message is required';
    return false;
  }
  if (message.value.length < 10) {
    errors.value.message = 'Message must be at least 10 characters';
    return false;
  }
  delete errors.value.message;
  return true;
};

const handleSubmit = () => {
  const isValid = validateName() && validateEmail() && validateMessage();

  if (isValid) {
    console.log('Contact form submitted:', {
      name: name.value,
      email: email.value,
      message: message.value,
    });
    alert('Message sent!');
  }
};
</script>

<template>
  <div class="form-container">
    <h1>Contact Us</h1>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label>Name</label>
        <input
          v-model="name"
          @blur="validateName"
          type="text"
          placeholder="Your name"
        />
        <span v-if="errors.name" class="error">{{ errors.name }}</span>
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
        <label>Message</label>
        <textarea
          v-model="message"
          @blur="validateMessage"
          placeholder="Your message"
          rows="4"
        ></textarea>
        <span v-if="errors.message" class="error">{{ errors.message }}</span>
      </div>

      <button type="submit">Send Message</button>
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
input,
textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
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
