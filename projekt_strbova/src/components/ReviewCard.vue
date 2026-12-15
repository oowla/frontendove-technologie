<script setup>
import StarRating from './StarRating.vue'

defineProps({
  review: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="review-card">
    <div class="review-stars">
      <StarRating :model-value="review.rating" readonly />
    </div>
    <p v-if="review.comment" class="review-text">"{{ review.comment }}"</p>
    <p v-else class="review-text" style="color: var(--grey);">No comment</p>
    <div class="review-author">
      - @{{ review.reviewer_username }}
      <span style="color: var(--grey); font-size: 12px;">· {{ review.created_at }}</span>
    </div>
  </div>
</template>