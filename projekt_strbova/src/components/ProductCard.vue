<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useItemsStore } from '../stores/items'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['like-toggled'])

const router = useRouter()
const itemsStore = useItemsStore()

const isLiked = computed(() => itemsStore.isLiked(props.item.id))

const primaryImage = computed(() => {
  if (props.item.images && props.item.images.length > 0) {
    return props.item.images[0]
  }
  return 'images/no-image.jpg'
})

function handleFavorite() {
  const status = itemsStore.toggleLike(props.item.id)
  if (status === 'not_logged_in') {
    router.push('/login')
    return
  }
  emit('like-toggled', { id: props.item.id, status })
}
</script>

<template>
  <div class="product-card">
    <div class="product-image-wrapper">
      <RouterLink :to="`/item/${item.id}`">
        <img :src="primaryImage" :alt="item.title" />
      </RouterLink>

      <button
        class="btn-favorite"
        :class="{ active: isLiked }"
        title="Add to favorites"
        @click="handleFavorite"
      >
        <i class="fa-solid fa-heart"></i>
      </button>
    </div>

    <div class="product-info">
      <div class="product-brand">
        <RouterLink :to="`/item/${item.id}`" style="text-decoration: none; color: inherit;">
          {{ item.title }}
        </RouterLink>
      </div>

      <div class="product-details">
        <span class="product-price">${{ item.price }}</span>
        <span class="product-size">{{ item.size }}</span>
      </div>
    </div>
  </div>
</template>