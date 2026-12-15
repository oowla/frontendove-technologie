<script setup>
import { useItemsStore } from '../stores/items'
import ProductCard from '../components/ProductCard.vue'
import SectionTitle from '../components/SectionTitle.vue'
import { ref } from 'vue'

const itemsStore = useItemsStore()
const notice = ref('')
function handleLikeToggled({ status }) {
  if (status !== 'unliked') return
  notice.value = 'Item removed from your liked items.'
  setTimeout(() => (notice.value = ''), 2500)
}
</script>

<template>
  <main style="max-width: 1400px; margin: 60px auto; padding: 0 5%;">
    <SectionTitle title="Your Liked Items" />
    <p v-if="notice" class="liked-notice">{{ notice }}</p>

    <div v-if="itemsStore.likedItems.length > 0" class="product-grid">
      <ProductCard
        @like-toggled="handleLikeToggled"
        v-for="item in itemsStore.likedItems"
        :key="item.id"
        :item="item"
      />
    </div>

    <div
      v-else
      style="padding: 40px; text-align: center; background-color: var(--white); border: 2px solid var(--dark-charcoal);"
    >
      <i class="fa-regular fa-heart" style="font-size: 3rem; margin-bottom: 20px; color: var(--grey);"></i>
      <h3 style="margin-bottom: 10px;">You haven't liked any items yet.</h3>
      <p style="color: var(--grey);">Find pieces for your dark aesthetic and save them here.</p>
    </div>
  </main>
</template>
<style scoped>
.liked-notice {
  border: 2px solid var(--red-crimson);
  color: var(--red-crimson);
  padding: 10px 16px;
  font-weight: bold;
}
</style>