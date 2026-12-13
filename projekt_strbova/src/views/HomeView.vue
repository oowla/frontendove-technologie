<script setup>
import { useItemsStore } from '../stores/items'
import ProductCard from '../components/ProductCard.vue'
import SectionTitle from '../components/SectionTitle.vue'

const itemsStore = useItemsStore()
</script>

<template>
  <div>
    <section class="hero">
      <div class="hero-text">
        <h1>Curate Your<br>Dark Aesthetic.</h1>
        <p>Buy and sell alternative, gothic, and vintage fashion. Give dark garments a second life.</p>
        <RouterLink to="/search" style="text-decoration: none;">
          <button class="btn-primary">SHOP THE ARCHIVE</button>
        </RouterLink>
      </div>
      <div class="hero-image">
        <img :src="'images/skull.jpg'" alt="Dark Fashion" />
      </div>
    </section>

    <main>
      <SectionTitle title="New Items" />

      <div v-if="itemsStore.availableItems.length > 0" class="product-grid">
        <ProductCard
          v-for="item in itemsStore.availableItems"
          :key="item.id"
          :item="item"
        />
      </div>

      <p v-else>No items found. Be first to upload something!</p>
    </main>
  </div>
</template>