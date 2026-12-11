import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { initialUsers } from '../data/mockData'

export const useAuthStore = defineStore('auth', () => {
  const users = ref(
    JSON.parse(localStorage.getItem('nocturne_users')) || initialUsers
  )
  const currentUser = ref(
    JSON.parse(localStorage.getItem('nocturne_current_user')) || null
  )

  const isAuthenticated = computed(() => !!currentUser.value)

  function saveUsers() {
    localStorage.setItem('nocturne_users', JSON.stringify(users.value))
  }

  function saveSession() {
    localStorage.setItem('nocturne_current_user', JSON.stringify(currentUser.value))
  }

  function login(email, password) {
    const found = users.value.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) {
      return { success: false, message: 'Wrong email or password. Please try again.' }
    }
    currentUser.value = { id: found.id, username: found.username, email: found.email }
    saveSession()
    return { success: true }
  }

  function register(username, email, password) {
    const exists = users.value.some((u) => u.email.toLowerCase() === email.toLowerCase())
    if (exists) {
      return { success: false, message: 'Email is already taken.' }
    }
    const newUser = {
      id: Date.now(),
      username,
      email,
      password,
      location: 'Underworld',
      joined: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    }
    users.value.push(newUser)
    saveUsers()
    return { success: true }
  }

  function logout() {
    currentUser.value = null
    localStorage.removeItem('nocturne_current_user')
  }

  function getUserById(id) {
    return users.value.find((u) => u.id === Number(id)) || null
  }

  return {
    users,
    currentUser,
    isAuthenticated,
    login,
    register,
    logout,
    getUserById
  }
})