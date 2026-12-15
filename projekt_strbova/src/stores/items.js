import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { initialItems, categories, conditions } from '../data/mockData'
import { load, save } from '../utils/storage'
import { useAuthStore } from './auth'
import { useSocialStore } from './social'

export const useItemsStore = defineStore('items', () => {
  const items = ref(load('items', initialItems))
  const likesByUser = ref(load('likes', {}))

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

  function getConditionLabel(value) {
    const condition = conditions.find((c) => c.value === value)
    return condition ? condition.label : value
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
      save('likes', likesByUser.value)
      return 'unliked'
    } else {
      likesByUser.value[uid].push(Number(itemId))
      save('likes', likesByUser.value)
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
    save('items', items.value)
    return item.id
  }

  function updateItem(id, updatedFields) {
    const idx = items.value.findIndex((i) => i.id === Number(id))
    if (idx !== -1) {
      items.value[idx] = { ...items.value[idx], ...updatedFields }
      save('items', items.value)
      return true
    }
    return false
  }

  function deleteItem(id) {
    items.value = items.value.filter((i) => i.id !== Number(id))
    save('items', items.value)
  }

  function deleteListingsBySeller(sellerId) {
    items.value = items.value.filter(
      (i) => !(i.seller_id === Number(sellerId) && i.item_status === 'available')
    )
    save('items', items.value)
  }

  function buyItem(id) {
    const auth = useAuthStore()
    const social = useSocialStore()
    const item = getItemById(id)

    if (!auth.currentUser || !item) return false
    if (item.item_status !== 'available') return false
    if (item.seller_id === auth.currentUser.id) return false

    item.item_status = 'sold'
    save('items', items.value)
    social.createOrder(item, auth.currentUser.id)
    return true
  }

  return {
    items,
    categories,
    conditions,
    availableItems,
    likedItems,
    getItemById,
    getCategoryName,
    getConditionLabel,
    searchItems,
    isLiked,
    toggleLike,
    addItem,
    updateItem,
    deleteItem,
    deleteListingsBySeller,
    buyItem
  }
})
