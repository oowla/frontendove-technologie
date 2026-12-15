<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  images: {
    type: Array,
    default: () => []
  },
  altText: {
    type: String,
    default: 'Product image'
  }
})

const displayImages = computed(() =>
  props.images.length > 0 ? props.images : ['images/no-image.jpg']
)

const currentIndex = ref(0)
const isFullscreen = ref(false)
const zoom = ref(1)

function prevImage() {
  currentIndex.value =
    (currentIndex.value - 1 + displayImages.value.length) % displayImages.value.length
}

function nextImage() {
  currentIndex.value = (currentIndex.value + 1) % displayImages.value.length
}

function openFullscreen() {
  isFullscreen.value = true
  zoom.value = 1
}

function closeFullscreen() {
  isFullscreen.value = false
  zoom.value = 1
}

function zoomIn() {
  if (zoom.value < 3) zoom.value = Number((zoom.value + 0.25).toFixed(2))
}

function zoomOut() {
  if (zoom.value > 0.75) zoom.value = Number((zoom.value - 0.25).toFixed(2))
}

function resetZoom() {
  zoom.value = 1
}
</script>

<template>
  <div
    class="item-gallery"
    style="position: relative; display: flex; align-items: center; justify-content: center; background: var(--white); height: 600px; overflow: hidden; border: 2px solid var(--dark-charcoal); box-shadow: 6px 6px 0px var(--dark-charcoal);"
  >
    <button
      v-if="displayImages.length > 1"
      class="gallery-nav"
      style="position: absolute; left: 20px; z-index: 10; background: rgba(0,0,0,0.5); color: white; border: none; font-size: 24px; padding: 10px 15px; cursor: pointer;"
      @click="prevImage"
    >
      ❮
    </button>

    <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
      <img
        :src="displayImages[currentIndex]"
        :alt="altText"
        style="width: 100%; height: 100%; object-fit: cover; cursor: pointer;"
        @click="openFullscreen"
      />
    </div>

    <button
      v-if="displayImages.length > 1"
      class="gallery-nav"
      style="position: absolute; right: 20px; z-index: 10; background: rgba(0,0,0,0.5); color: white; border: none; font-size: 24px; padding: 10px 15px; cursor: pointer;"
      @click="nextImage"
    >
      ❯
    </button>

    <div
      v-if="displayImages.length > 1"
      style="position: absolute; bottom: 15px; display: flex; gap: 8px; z-index: 10;"
    >
      <span
        v-for="(_, index) in displayImages"
        :key="index"
        :style="{
          width: '10px',
          height: '10px',
          background: index === currentIndex ? 'white' : 'rgba(255,255,255,0.5)',
          borderRadius: '50%',
          cursor: 'pointer'
        }"
        @click="currentIndex = index"
      ></span>
    </div>

    <div
      v-if="isFullscreen"
      style="position: fixed; inset: 0; background: rgba(0,0,0,0.95); z-index: 1000; display: flex; align-items: center; justify-content: center;"
    >
      <button
        style="position: absolute; top: 20px; right: 30px; background: none; border: none; color: white; font-size: 40px; cursor: pointer; z-index: 1005;"
        @click="closeFullscreen"
      >
        ×
      </button>

      <button
        v-if="displayImages.length > 1"
        style="position: absolute; left: 30px; background: rgba(255,255,255,0.85); border: none; font-size: 32px; padding: 15px 20px; cursor: pointer; z-index: 1005;"
        @click="prevImage"
      >
        ❮
      </button>

      <img
        :src="displayImages[currentIndex]"
        :alt="altText"
        :style="{
          maxWidth: '85%',
          maxHeight: '85%',
          objectFit: 'contain',
          transform: `scale(${zoom})`,
          transition: 'transform 0.2s ease'
        }"
      />

      <button
        v-if="displayImages.length > 1"
        style="position: absolute; right: 30px; background: rgba(255,255,255,0.85); border: none; font-size: 32px; padding: 15px 20px; cursor: pointer; z-index: 1005;"
        @click="nextImage"
      >
        ❯
      </button>

      <div
        style="position: absolute; bottom: 30px; left: 50%; transform: translateX(-50%); background: rgba(60,60,60,0.9); padding: 10px 18px; display: flex; gap: 12px; align-items: center; z-index: 1005;"
      >
        <button class="zoom-btn" @click="zoomOut">−</button>
        <span style="color: white; font-weight: bold; min-width: 50px; text-align: center;">
          {{ Math.round(zoom * 100) }}%
        </span>
        <button class="zoom-btn" @click="zoomIn">+</button>
        <button class="zoom-btn" @click="resetZoom">Reset</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.zoom-btn {
  background: rgba(120, 120, 120, 0.8);
  border: 1px solid rgba(180, 180, 180, 0.5);
  color: white;
  padding: 6px 12px;
  font-weight: bold;
}
</style>