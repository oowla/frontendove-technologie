<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useItemsStore } from '../stores/items'
import { useAuthStore } from '../stores/auth'
import { useSocialStore } from '../stores/social'
import ImageGallery from '../components/ImageGallery.vue'

const route = useRoute()
const router = useRouter()
const itemsStore = useItemsStore()
const auth = useAuthStore()
const socialStore = useSocialStore()

const purchaseSuccess = ref(false)

const item = computed(() => itemsStore.getItemById(route.params.id))
const seller = computed(() =>
  item.value ? auth.getUserById(item.value.seller_id) : null
)
const isOwner = computed(
  () => auth.currentUser && item.value && auth.currentUser.id === item.value.seller_id
)

function handleBuy() {
  if (!auth.isAuthenticated) {
    router.push('/login')
    return
  }
  if (itemsStore.buyItem(item.value.id)) {
    purchaseSuccess.value = true
  }
}

function handleMessageSeller() {
  if (!auth.isAuthenticated) {
    router.push('/login')
    return
  }
  const convId = socialStore.ensureConversation(
    item.value.id,
    auth.currentUser.id,
    item.value.seller_id
  )
  if (convId) {
    router.push(`/messages/${convId}`)
  }
}

function handleDelete() {
  if (confirm('Are you sure you want to delete this listing?')) {
    itemsStore.deleteItem(item.value.id)
    router.push('/')
  }
}
</script>

<template>
  <main class="vinted-item-main">
    <div v-if="!item" class="error-box">
      The ad was not found or was deleted.
    </div>

    <div v-else class="big-white-wrapper">
      <ImageGallery :images="item.images" :alt-text="item.title" />

      <div class="item-details-content">
        <div
          v-if="purchaseSuccess"
          style="background: #d4edda; color: #155724; border: 1px solid #c3e6cb; padding: 15px; margin-bottom: 20px; font-weight: bold;"
        >
          Purchase successful! You can now leave a review on the seller's profile.
        </div>

        <h1 class="item-title">{{ item.title }}</h1>
        <div class="item-price">${{ item.price }}</div>

        <div class="item-specs">
          <div class="spec-row">
            <span class="spec-label">Size</span>
            <span class="spec-value">{{ item.size }}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Brand</span>
            <span class="spec-value" style="font-weight: bold;">{{ item.brand }}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Condition</span>
            <span class="spec-value">{{ item.condition_status }}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Category</span>
            <span class="spec-value">{{ itemsStore.getCategoryName(item.category_id) }}</span>
          </div>
          <div v-if="seller" class="spec-row">
            <span class="spec-label">Seller</span>
            <span class="spec-value" style="font-weight: bold;">
              <RouterLink
                :to="`/profile/${seller.id}`"
                style="color: var(--dark-charcoal); text-decoration: none;"
              >
                @{{ seller.username }}
              </RouterLink>
            </span>
          </div>
        </div>

        <div class="item-description">
          {{ item.description }}
        </div>

        <div class="item-actions">
          <template v-if="isOwner">
            <RouterLink :to="`/edit/${item.id}`" class="action-link">
              <button class="btn-primary" style="width: 100%; padding: 15px; margin-bottom: 10px;">
                <i class="fa-solid fa-pen"></i> EDIT ITEM
              </button>
            </RouterLink>
            <button
              class="btn-sell"
              style="width: 100%; padding: 15px; background: transparent; color: var(--red-crimson); border: 2px solid var(--red-crimson);"
              @click="handleDelete"
            >
              <i class="fa-solid fa-trash"></i> DELETE
            </button>
          </template>

          <template v-else>
            <button
              v-if="item.item_status === 'sold'"
              class="btn-primary"
              disabled
              style="width: 100%; padding: 20px; font-size: 1rem; letter-spacing: 2px; opacity: 0.5; cursor: not-allowed;"
            >
              SOLD OUT
            </button>

            <template v-else-if="auth.isAuthenticated">
              <button
                class="btn-primary"
                style="width: 100%; padding: 20px; font-size: 1.05rem; letter-spacing: 2px; margin-bottom: 12px;"
                @click="handleBuy"
              >
                <i class="fa-solid fa-shopping-bag"></i> BUY NOW
              </button>

              <button
                class="btn-sell"
                style="width: 100%; padding: 15px; font-size: 0.95rem; letter-spacing: 1.5px; background: var(--white); color: var(--dark-charcoal); border: 1px solid var(--dark-charcoal);"
                @click="handleMessageSeller"
              >
                <i class="fa-solid fa-envelope"></i> MESSAGE SELLER
              </button>
            </template>

            <RouterLink v-else to="/login" style="width: 100%; text-decoration: none; display: block;">
              <button class="btn-primary" style="width: 100%; padding: 20px; font-size: 1rem; letter-spacing: 2px;">
                LOG IN TO BUY
              </button>
            </RouterLink>
          </template>
        </div>
      </div>
    </div>
  </main>
</template>