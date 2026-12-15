<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useItemsStore } from '../stores/items'
import { resizeImage } from '../utils/image'
import SectionTitle from '../components/SectionTitle.vue'

const itemsStore = useItemsStore()
const router = useRouter()

const title = ref('')
const description = ref('')
const categoryId = ref('')
const conditionStatus = ref('')
const brand = ref('')
const size = ref('')
const price = ref('')
const previews = ref([])
const errorMessage = ref('')

async function handleFileChange(event) {
  const files = Array.from(event.target.files).slice(0, 5)
  previews.value = []
  for (const file of files) {
    const dataUrl = await resizeImage(file)
    previews.value.push(dataUrl)
  }
}

function handleSubmit() {
  errorMessage.value = ''
  if (previews.value.length === 0) {
    errorMessage.value = 'Please upload at least 1 photo.'
    return
  }

  const newId = itemsStore.addItem({
    title: title.value.trim(),
    description: description.value.trim(),
    category_id: Number(categoryId.value),
    condition_status: conditionStatus.value,
    brand: brand.value.trim(),
    size: size.value.trim(),
    price: Number(price.value),
    images: [...previews.value]
  })

  router.push(`/item/${newId}`)
}
</script>

<template>
  <main class="sell-main">
    <div class="sell-container">
      <SectionTitle title="List an Item" />

      <div v-if="errorMessage" class="error-box">
        {{ errorMessage }}
      </div>

      <form class="sell-form" @submit.prevent="handleSubmit">
        <div class="form-section">
          <h3>Photos</h3>
          <p class="section-desc">Add up to 5 photos. The first photo will be your main image.</p>

          <div class="photo-upload-area">
            <input
              type="file"
              multiple
              accept="image/*"
              class="file-input"
              @change="handleFileChange"
            />
            <div v-if="previews.length === 0" class="upload-placeholder">
              <i class="fa-solid fa-camera"></i>
              <span>Click to upload or drag & drop</span>
            </div>
            <div v-else class="preview-container">
              <img
                v-for="(src, idx) in previews"
                :key="idx"
                :src="src"
                alt="Preview"
                class="image-preview"
              />
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3>About the Item</h3>

          <div class="form-group">
            <label for="title">Title</label>
            <input
              id="title"
              v-model="title"
              type="text"
              placeholder="e.g., Vintage Distressed Leather Jacket"
              required
            />
          </div>

          <div class="form-group">
            <label for="description">Description</label>
            <textarea
              id="description"
              v-model="description"
              rows="5"
              placeholder="Describe the item, flaws, fit, etc..."
              required
            ></textarea>
          </div>
        </div>

        <div class="form-section">
          <h3>Details</h3>

          <div class="form-row">
            <div class="form-group half">
              <label for="category_id">Category</label>
              <select id="category_id" v-model="categoryId" required>
                <option value="">Select Category...</option>
                <option v-for="cat in itemsStore.categories" :key="cat.id" :value="cat.id">
                  {{ cat.name }}
                </option>
              </select>
            </div>

            <div class="form-group half">
              <label for="condition_status">Condition</label>
              <select id="condition_status" v-model="conditionStatus" required>
                <option value="">Select Condition...</option>
                <option value="new_tags">New with tags</option>
                <option value="new_no_tags">New without tags</option>
                <option value="very_good">Very Good</option>
                <option value="good">Good</option>
                <option value="flawed">Flawed / Distressed</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group half">
              <label for="brand">Brand</label>
              <input
                id="brand"
                v-model="brand"
                type="text"
                placeholder="e.g., Dr. Martens, Killstar..."
                required
              />
            </div>
            <div class="form-group half">
              <label for="size">Size</label>
              <input
                id="size"
                v-model="size"
                type="text"
                placeholder="e.g., M, 38, UK 8"
                required
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group half price-group">
              <label for="price">Price</label>
              <div class="price-input-wrapper">
                <span class="currency-symbol">$</span>
                <input
                  id="price"
                  v-model="price"
                  type="number"
                  step="0.01"
                  min="1"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <button type="submit" class="btn-primary btn-large">UPLOAD LISTING</button>
      </form>
    </div>
  </main>
</template>