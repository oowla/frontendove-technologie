<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useItemsStore } from '../stores/items'
import { useAuthStore } from '../stores/auth'
import SectionTitle from '../components/SectionTitle.vue'
import AlertMessage from '../components/AlertMessage.vue'

const route = useRoute()
const itemsStore = useItemsStore()
const auth = useAuthStore()

const item = computed(() => itemsStore.getItemById(route.params.id))
const hasPermission = computed(
  () => item.value && auth.currentUser && item.value.seller_id === auth.currentUser.id
)

const title = ref(item.value?.title || '')
const description = ref(item.value?.description || '')
const size = ref(item.value?.size || '')
const price = ref(item.value?.price || '')
const successMessage = ref('')

function handleUpdate() {
  if (!hasPermission.value) return
  itemsStore.updateItem(item.value.id, {
    title: title.value.trim(),
    description: description.value.trim(),
    size: size.value.trim(),
    price: Number(price.value)
  })
  successMessage.value = 'Item successfully updated!'
}
</script>

<template>
  <main class="sell-main">
    <AlertMessage v-if="!hasPermission">
      You do not have permission to edit this item.
    </AlertMessage>

    <div v-else class="sell-container">
      <SectionTitle title="Edit Listing" />

      <AlertMessage v-if="successMessage" variant="success">
        {{ successMessage }}
        <RouterLink :to="`/item/${item.id}`" style="margin-left: 10px; color: #155724;">
          View item &rarr;
        </RouterLink>
      </AlertMessage>

      <form @submit.prevent="handleUpdate">
        <div class="form-group">
          <label for="edit-title">Title</label>
          <input id="edit-title" v-model="title" type="text" required />
        </div>

        <div class="form-group">
          <label for="edit-desc">Description</label>
          <textarea id="edit-desc" v-model="description" rows="5" required></textarea>
        </div>

        <div class="form-row">
          <div class="form-group half">
            <label for="edit-size">Size</label>
            <input id="edit-size" v-model="size" type="text" required />
          </div>
          <div class="form-group half">
            <label for="edit-price">Price ($)</label>
            <input id="edit-price" v-model="price" type="number" step="0.01" min="1" required />
          </div>
        </div>

        <button type="submit" class="btn-primary btn-large" style="margin-top: 20px;">
          SAVE CHANGES
        </button>
      </form>
    </div>
  </main>
</template>