<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import SectionTitle from '../components/SectionTitle.vue'

const auth = useAuthStore()

const username = ref('')
const email = ref('')
const password = ref('')
const errorMessage = ref('')
const successMessage = ref('')

function handleRegister() {
  errorMessage.value = ''
  successMessage.value = ''

  const result = auth.register(username.value.trim(), email.value.trim(), password.value)
  if (result.success) {
    successMessage.value = 'Account has been successfully created! You can log in now.'
    username.value = ''
    email.value = ''
    password.value = ''
  } else {
    errorMessage.value = result.message
  }
}
</script>

<template>
  <main class="auth-main" style="margin: 60px auto;">
    <div class="auth-container">
      <div style="text-align: center; margin-bottom: 30px;">
        <SectionTitle title="Sign Up" />
      </div>

      <div v-if="errorMessage" class="error-box">
        {{ errorMessage }}
      </div>

      <div
        v-if="successMessage"
        class="error-box"
        style="background-color: #d4edda; color: #155724; border-color: #c3e6cb;"
      >
        {{ successMessage }}
      </div>

      <form class="auth-form" @submit.prevent="handleRegister">
        <div class="form-group">
          <label for="username">Username</label>
          <input
            id="username"
            v-model="username"
            type="text"
            required
            placeholder="Choose a username"
          />
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            placeholder="Enter your email"
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            placeholder="Create a password"
          />
        </div>

        <div style="margin-top: 30px;">
          <button type="submit" class="btn-primary btn-large" style="width: 100%;">
            JOIN NOCTURNE
          </button>
        </div>
      </form>

      <div class="auth-links">
        <p>Already have an account? <RouterLink to="/login">Log in here</RouterLink>.</p>
      </div>
    </div>
  </main>
</template>

<style scoped>
:deep(.title-line) {
  margin: 10px auto;
}
input[type="email"],
input[type="password"] {
  padding: 15px;
  border: 2px solid var(--dark-charcoal);
  background-color: var(--white);
  font-family: 'Roboto', sans-serif;
  font-size: 15px;
  outline: none;
  transition: all 0.3s;
}
input[type="email"]:focus,
input[type="password"]:focus {
  border-color: var(--red-crimson);
  box-shadow: 4px 4px 0px var(--red-crimson);
}
</style>