import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { initialUsers } from '../data/mockData'
import { load, save, remove } from '../utils/storage'
import { useItemsStore } from './items'

export const useAuthStore = defineStore('auth', () => {
  const users = ref(load('users', initialUsers))
  const currentUser = ref(load('current_user', null))

  const isAuthenticated = computed(() => !!currentUser.value)

  function login(email, password) {
    const found = users.value.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) {
      return { success: false, message: 'Wrong email or password. Please try again.' }
    }
    currentUser.value = { id: found.id, username: found.username, email: found.email }
    save('current_user', currentUser.value)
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
    save('users', users.value)
    return { success: true }
  }

  function logout() {
    currentUser.value = null
    remove('current_user')
  }

  function getUserById(id) {
    return users.value.find((u) => u.id === Number(id)) || null
  }

  function deleteAccount() {
    if (!currentUser.value) return false

    const userId = currentUser.value.id
    useItemsStore().deleteListingsBySeller(userId)
    users.value = users.value.filter((u) => u.id !== userId)
    save('users', users.value)
    logout()
    return true
  }

  return {
    users,
    currentUser,
    isAuthenticated,
    login,
    register,
    logout,
    getUserById,
    deleteAccount
  }
})
