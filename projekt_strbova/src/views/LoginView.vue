<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import SectionTitle from '../components/SectionTitle.vue'
import AlertMessage from '../components/AlertMessage.vue'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const errorMessage = ref('')

function handleLogin() {
  errorMessage.value = ''
  const result = auth.login(email.value.trim(), password.value)
  if (result.success) {
    router.push('/')
  } else {
    errorMessage.value = result.message
  }
}

function fillDemo() {
  email.value = 'raven@nocturne.sk'
  password.value = 'password123'
}
</script>

<template>
  <main class="auth-main" style="margin: 60px auto;">
    <div class="auth-container">
      <div style="text-align: center; margin-bottom: 30px;">
        <SectionTitle title="Log In" />
      </div>

      <AlertMessage v-if="errorMessage">
        {{ errorMessage }}
      </AlertMessage>

      <form class="auth-form" @submit.prevent="handleLogin">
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
            placeholder="Enter your password"
          />
        </div>

        <div style="margin-top: 20px;">
          <button type="submit" class="btn-primary btn-large" style="width: 100%;">
            ENTER THE ARCHIVE
          </button>
        </div>
      </form>

      <div style="margin-top: 15px; text-align: center;">
        <button
          type="button"
          class="btn-sell"
          style="width: 100%; color: var(--dark-charcoal); border-color: var(--dark-charcoal);"
          @click="fillDemo"
        >
          FILL DEMO ACCOUNT (raven@nocturne.sk)
        </button>
      </div>

      <div class="auth-links">
        <p>Don't have an account? <RouterLink to="/register">Sign up here</RouterLink>.</p>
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