<script setup>
import { ref } from 'vue'

defineProps({
  readonly: {
    type: Boolean,
    default: false
  }
})

const model = defineModel({ type: Number, default: 0 })
const hoverRating = ref(0)

function selectStar(star) {
  model.value = star
}
</script>

<template>
  <div class="stars-wrapper">
    <template v-if="readonly">
      <span v-for="star in 5" :key="star" class="star readonly">
        {{ star <= model ? '★' : '☆' }}
      </span>
    </template>

    <template v-else>
      <button
        v-for="star in 5"
        :key="star"
        type="button"
        class="star interactive"
        :class="{ active: star <= (hoverRating || model) }"
        @mouseenter="hoverRating = star"
        @mouseleave="hoverRating = 0"
        @click="selectStar(star)"
      >
        ★
      </button>
    </template>
  </div>
</template>

<style scoped>
.stars-wrapper {
  display: inline-flex;
  gap: 4px;
}
.star.readonly {
  color: var(--red-crimson);
  font-size: 1.2rem;
}
.star.interactive {
  background: none;
  border: none;
  font-size: 1.8rem;
  color: #ccc;
  padding: 0;
  cursor: pointer;
}
.star.interactive.active {
  color: var(--red-crimson);
}
</style>