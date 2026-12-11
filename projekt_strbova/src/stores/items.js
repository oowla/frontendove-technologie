import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { initialItems, categories } from '../data/mockData'
import { useAuthStore } from './auth'

export const useItemsStore = defineStore('items', () => {
  const items = ref(
    JSON.parse(localStorage.getItem('nocturne_items')) || initialItems
  )

  const likesByUser = ref(
    JSON.parse(localStorage.getItem('nocturne_likes')) || {}
  )

  function saveItems() {
    localStorage.setItem('nocturne_items', JSON.stringify(items.value))
  }

  function saveLikes() {
    localStorage.setItem('nocturne_likes', JSON.stringify(likesByUser.value))
  }

  const availableItems = computed(() =>
    items.value.filter((item) => item.item_status === 'available')
  )

  function getItemById(id) {
    return items.value.find((item) => item.id === Number(id)) || null
  }

  function getCategoryName(categoryId) {
    const cat = categories.find((c) => c.id === Number(categoryId))
    return cat ? cat.name : 'Other'
  }

  function searchItems(query = '', categoryId = '') {
    return availableItems.value.filter((item) => {
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q)
      const matchesCategory =
        !categoryId || Number(item.category_id) === Number(categoryId)
      return matchesQuery && matchesCategory
    })
  }

  function isLiked(itemId) {
    const auth = useAuthStore()
    if (!auth.currentUser) return false
    const userLikes = likesByUser.value[auth.currentUser.id] || []
    return userLikes.includes(Number(itemId))
  }

  function toggleLike(itemId) {
    const auth = useAuthStore()
    if (!auth.currentUser) return 'not_logged_in'

    const uid = auth.currentUser.id
    if (!likesByUser.value[uid]) likesByUser.value[uid] = []

    const idx = likesByUser.value[uid].indexOf(Number(itemId))
    if (idx > -1) {
      likesByUser.value[uid].splice(idx, 1)
      saveLikes()
      return 'unliked'
    } else {
      likesByUser.value[uid].push(Number(itemId))
      saveLikes()
      return 'liked'
    }
  }

  const likedItems = computed(() => {
    const auth = useAuthStore()
    if (!auth.currentUser) return []
    const userLikes = likesByUser.value[auth.currentUser.id] || []
    return items.value.filter((item) => userLikes.includes(item.id))
  })

  function addItem(newItemData) {
    const auth = useAuthStore()
    const item = {
      id: Date.now(),
      seller_id: auth.currentUser.id,
      item_status: 'available',
      ...newItemData
    }
    items.value.unshift(item)
    saveItems()
    return item.id
  }

  function updateItem(id, updatedFields) {
    const idx = items.value.findIndex((i) => i.id === Number(id))
    if (idx !== -1) {
      items.value[idx] = { ...items.value[idx], ...updatedFields }
      saveItems()
      return true
    }
    return false
  }

  function deleteItem(id) {
    items.value = items.value.filter((i) => i.id !== Number(id))
    saveItems()
  }

  function buyItem(id) {
    const item = getItemById(id)
    if (item && item.item_status === 'available') {
      item.item_status = 'sold'
      saveItems()
      return true
    }
    return false
  }

  return {
    items,
    categories,
    availableItems,
    likedItems,
    getItemById,
    getCategoryName,
    searchItems,
    isLiked,
    toggleLike,
    addItem,
    updateItem,
    deleteItem,
    buyItem
  }
})