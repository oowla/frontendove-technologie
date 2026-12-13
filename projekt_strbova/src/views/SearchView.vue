<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useItemsStore } from '../stores/items'
import ProductCard from '../components/ProductCard.vue'
import SectionTitle from '../components/SectionTitle.vue'

const route = useRoute()
const router = useRouter()
const itemsStore = useItemsStore()

const searchQuery = ref(route.query.q || '')
const selectedCategory = ref(route.query.category || '')

watch(
  () => route.query,
  (newQuery) => {
    searchQuery.value = newQuery.q || ''
    selectedCategory.value = newQuery.category || ''
  }
)

const filteredItems = computed(() =>
  itemsStore.searchItems(searchQuery.value, selectedCategory.value)
)

const pageHeading = computed(() => {
  if (searchQuery.value.trim()) {
    return `Results for: '${searchQuery.value.trim()}'`
  }
  if (selectedCategory.value) {
    return `Category: ${itemsStore.getCategoryName(selectedCategory.value)}`
  }
  return 'All Archive Items'
})

function submitSearch() {
  router.push({
    path: '/search',
    query: {
      ...(searchQuery.value.trim() ? { q: searchQuery.value.trim() } : {}),
      ...(selectedCategory.value ? { category: selectedCategory.value } : {})
    }
  })
}

function clearFilters() {
  searchQuery.value = ''
  selectedCategory.value = ''
  router.push('/search')
}
</script>

<template>
  <main class="search-main">
    <div class="big-search-container">
      <form class="big-search-form" @submit.prevent="submitSearch">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search for items, brands, or aesthetics..."
        />
        <button type="submit" class="btn-primary">SEARCH</button>
      </form>

      <div style="margin-top: 15px; display: flex; gap: 10px; flex-wrap: wrap;">
        <button
          class="btn-sell"
          :style="!selectedCategory ? 'background: var(--dark-charcoal); color: var(--white); border-color: var(--dark-charcoal);' : 'color: var(--dark-charcoal); border-color: var(--dark-charcoal);'"
          @click="selectedCategory = ''; submitSearch()"
        >
          All
        </button>
        <button
          v-for="cat in itemsStore.categories"
          :key="cat.id"
          class="btn-sell"
          :style="Number(selectedCategory) === cat.id ? 'background: var(--dark-charcoal); color: var(--white); border-color: var(--dark-charcoal);' : 'color: var(--dark-charcoal); border-color: var(--dark-charcoal);'"
          @click="selectedCategory = cat.id; submitSearch()"
        >
          {{ cat.name }}
        </button>
      </div>
    </div>

    <SectionTitle :title="pageHeading" />

    <div v-if="filteredItems.length > 0" class="product-grid">
      <ProductCard
        v-for="item in filteredItems"
        :key="item.id"
        :item="item"
      />
    </div>

    <div
      v-else
      class="error-box"
      style="width: 100%; background-color: var(--white); color: var(--dark-charcoal); border-color: var(--dark-charcoal);"
    >
      No items found matching your dark aesthetic.
      <button class="btn-primary" style="margin-left: 15px;" @click="clearFilters">RESET FILTERS</button>
    </div>
  </main>
</template>