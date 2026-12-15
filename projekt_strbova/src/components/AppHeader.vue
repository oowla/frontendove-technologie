<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useItemsStore } from '../stores/items'

const auth = useAuthStore()
const itemsStore = useItemsStore()
const router = useRouter()
const searchQuery = ref('')

function handleSearch() {
  router.push({ path: '/search', query: { q: searchQuery.value.trim() } })
}

function handleLogout() {
  auth.logout()
  router.push('/')
}
</script>

<template>
  <header>
    <div class="header-inner">
      <RouterLink to="/" class="logo" style="text-decoration: none;">NOCTURNE.</RouterLink>

      <nav class="main-nav">
        <div class="dropdown">
          <a href="#" class="dropdown-toggle" @click.prevent>
            Categories <i class="fa-solid fa-chevron-down" style="font-size: 10px; margin-left: 5px;"></i>
          </a>
          <div class="dropdown-menu">
            <RouterLink
              v-for="cat in itemsStore.categories"
              :key="cat.id"
              :to="{ path: '/search', query: { category: cat.id } }"
            >
              {{ cat.name }}
            </RouterLink>
          </div>
        </div>

        <RouterLink to="/messages">Messages</RouterLink>
        <RouterLink to="/liked">Liked</RouterLink>
      </nav>

      <div class="user-actions" style="display: flex; align-items: center; gap: 20px;">
        <form class="hidden-search-form" @submit.prevent="handleSearch">
          <button type="submit" class="icon-btn search-trigger" style="padding: 0;">
            <i class="fa-solid fa-magnifying-glass"></i>
          </button>
          <input
            v-model="searchQuery"
            type="text"
            class="hidden-search-input"
            placeholder="Search..."
          />
        </form>

        <template v-if="auth.isAuthenticated">
          <div style="color: var(--white); font-size: 14px; font-weight: bold; letter-spacing: 1px;">
            Welcome,
            <RouterLink
              :to="`/profile/${auth.currentUser.id}`"
              style="color: var(--red-crimson); text-decoration: none; border-bottom: 1px solid var(--red-crimson);"
            >
              {{ auth.currentUser.username }}
            </RouterLink>
          </div>

          <button
            class="icon-btn"
            style="color: var(--grey); font-size: 16px;"
            title="Log Out"
            @click="handleLogout"
          >
            <i class="fa-solid fa-right-from-bracket"></i>
          </button>
        </template>

        <RouterLink v-else to="/login" class="icon-btn" style="text-decoration: none;" title="Log In">
          <i class="fa-regular fa-user"></i>
        </RouterLink>

        <RouterLink
          to="/sell"
          class="btn-sell"
          style="background-color: var(--white); color: var(--dark-charcoal);"
        >
          SELL ITEM
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hidden-search-input {
  width: 0;
  opacity: 0;
  padding: 0;
  transition: all 0.3s ease;
}
</style>