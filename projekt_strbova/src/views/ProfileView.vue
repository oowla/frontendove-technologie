<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useItemsStore } from '../stores/items'
import { useSocialStore } from '../stores/social'
import ProductCard from '../components/ProductCard.vue'
import SectionTitle from '../components/SectionTitle.vue'
import StarRating from '../components/StarRating.vue'
import ReviewCard from '../components/ReviewCard.vue'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const itemsStore = useItemsStore()
const socialStore = useSocialStore()

const profileId = computed(() => Number(route.params.id))
const profileUser = computed(() => auth.getUserById(profileId.value))

const profileItems = computed(() =>
  itemsStore.availableItems.filter((item) => item.seller_id === profileId.value)
)

const reviews = computed(() => socialStore.getReviewsBySeller(profileId.value))
const ratingData = computed(() => socialStore.getAverageRating(profileId.value))

const isOwnProfile = computed(
  () => auth.currentUser && auth.currentUser.id === profileId.value
)

const unreviewedOrders = computed(() => {
  if (!auth.currentUser || isOwnProfile.value) return []
  return socialStore.getUnreviewedOrders(auth.currentUser.id, profileId.value)
})

const newRating = ref(5)
const newComment = ref('')
const reviewMessage = ref('')

function submitReview() {
  if (unreviewedOrders.value.length === 0 || newRating.value < 1) return

  socialStore.addReview({
    sellerId: profileId.value,
    buyerUsername: auth.currentUser.username,
    orderId: unreviewedOrders.value[0].id,
    rating: newRating.value,
    comment: newComment.value
  })
  newComment.value = ''
  newRating.value = 5
  reviewMessage.value = 'Review has been added!'
}

function handleDeleteAccount() {
  if (
    confirm(
      'WARNING: Are you sure you want to delete your account? This action cannot be undone!'
    )
  ) {
    auth.deleteAccount()
    router.push('/')
  }
}
</script>

<template>
  <main style="max-width: 1200px; margin: 40px auto 100px auto; padding: 0 5%;">
    <div v-if="!profileUser" class="error-box">
      User not found.
    </div>

    <template v-else>
      <div class="profile-header">
        <div class="profile-avatar">
          <i class="fa-solid fa-user"></i>
        </div>
        <div class="profile-info" style="flex: 1;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 15px;">
            <div>
              <h1>@{{ profileUser.username }}</h1>
              <div class="profile-meta">
                <span><i class="fa-solid fa-location-dot"></i> {{ profileUser.location || 'Underworld' }}</span>
                <span><i class="fa-regular fa-calendar"></i> Joined {{ profileUser.joined || '2025' }}</span>
              </div>
              <div class="profile-stats">
                <strong>{{ profileItems.length }}</strong> Active Listings
              </div>
            </div>

            <button
              v-if="isOwnProfile"
              class="btn-sell"
              style="background-color: #ffebee; color: var(--red-crimson); border: 1px solid var(--red-crimson); padding: 10px 15px; font-size: 13px; font-weight: bold;"
              @click="handleDeleteAccount"
            >
              <i class="fa-solid fa-triangle-exclamation"></i> DELETE ACCOUNT
            </button>
          </div>
        </div>
      </div>

      <div class="profile-reviews">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid var(--dark-charcoal); padding-bottom: 10px; margin-bottom: 20px;">
          <h3 style="font-family: 'Playfair Display'; font-size: 1.5rem;">
            Reviews
            <span v-if="ratingData.total > 0" style="color: var(--red-crimson);">
              ★ {{ ratingData.avg }}
            </span>
          </h3>
          <span style="font-size: 13px; color: var(--grey);">({{ ratingData.total }} Reviews)</span>
        </div>

        <div
          v-if="reviewMessage"
          style="background: #d4edda; color: #155724; padding: 12px 18px; margin-bottom: 20px; border: 1px solid #c3e6cb;"
        >
          {{ reviewMessage }}
        </div>

        <div v-if="unreviewedOrders.length > 0" class="review-form-card">
          <h4 style="font-family: 'Playfair Display'; margin-bottom: 15px;">Leave a Review</h4>
          <form class="review-form" @submit.prevent="submitReview">
            <div style="margin-bottom: 12px;">
              <label style="font-size: 14px; margin-bottom: 6px; display: block;">Rating *</label>
              <StarRating v-model="newRating" />
            </div>

            <div style="margin-top: 12px;">
              <label style="font-size: 14px; margin-bottom: 6px; display: block;">Comment</label>
              <textarea
                v-model="newComment"
                rows="3"
                placeholder="Share your experience with this seller..."
                style="width: 100%; padding: 10px; border: 2px solid var(--dark-charcoal); font-family: inherit;"
              ></textarea>
            </div>

            <button type="submit" class="btn-primary" style="margin-top: 12px; padding: 10px 24px;">
              Submit Review
            </button>
          </form>
        </div>

        <template v-if="reviews.length > 0">
          <ReviewCard v-for="review in reviews" :key="review.id" :review="review" />
        </template>
        <p v-else style="color: var(--grey); text-align: center; padding: 30px 0;">
          This member has no reviews yet.
        </p>
      </div>

      <div style="margin-top: 60px;">
        <SectionTitle title="Member's Archive" />
      </div>

      <div v-if="profileItems.length > 0" class="product-grid">
        <ProductCard v-for="item in profileItems" :key="item.id" :item="item" />
      </div>
      <p v-else style="color: var(--grey);">This member currently has no active listings.</p>
    </template>
  </main>
</template>