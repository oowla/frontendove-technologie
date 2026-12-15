import { defineStore } from 'pinia'
import { ref } from 'vue'
import { initialReviews, initialConversations } from '../data/mockData'
import { load, save } from '../utils/storage'

export const useSocialStore = defineStore('social', () => {
  const reviews = ref(load('reviews', initialReviews))
  const conversations = ref(load('conversations', initialConversations))
  const orders = ref(load('orders', []))

  function createOrder(item, buyerId) {
    const order = {
      id: Date.now(),
      item_id: item.id,
      buyer_id: buyerId,
      seller_id: item.seller_id,
      price: item.price,
      created_at: new Date().toISOString().slice(0, 10)
    }
    orders.value.unshift(order)
    save('orders', orders.value)
    return order
  }

  function getUnreviewedOrders(buyerId, sellerId) {
    return orders.value.filter(
      (o) =>
        o.buyer_id === Number(buyerId) &&
        o.seller_id === Number(sellerId) &&
        !reviews.value.some((r) => r.order_id === o.id)
    )
  }

  function getReviewsBySeller(sellerId) {
    return reviews.value.filter((r) => r.reviewee_id === Number(sellerId))
  }

  function getAverageRating(sellerId) {
    const sellerReviews = getReviewsBySeller(sellerId)
    if (sellerReviews.length === 0) return { avg: 0, total: 0 }
    const sum = sellerReviews.reduce((acc, r) => acc + r.rating, 0)
    return {
      avg: (sum / sellerReviews.length).toFixed(1),
      total: sellerReviews.length
    }
  }

  function addReview({ sellerId, buyerUsername, orderId, rating, comment }) {
    reviews.value.unshift({
      id: Date.now(),
      reviewee_id: Number(sellerId),
      reviewer_username: buyerUsername,
      order_id: orderId,
      rating: Number(rating),
      comment: comment.trim(),
      created_at: new Date().toISOString().slice(0, 10)
    })
    save('reviews', reviews.value)
  }

  function getUserConversations(userId) {
    return conversations.value.filter(
      (c) => c.buyer_id === Number(userId) || c.seller_id === Number(userId)
    )
  }

  function ensureConversation(itemId, buyerId, sellerId) {
    if (Number(buyerId) === Number(sellerId)) return null

    const existing = conversations.value.find(
      (c) =>
        c.item_id === Number(itemId) &&
        c.buyer_id === Number(buyerId) &&
        c.seller_id === Number(sellerId)
    )
    if (existing) return existing.id

    const newConv = {
      id: Date.now(),
      item_id: Number(itemId),
      buyer_id: Number(buyerId),
      seller_id: Number(sellerId),
      messages: []
    }
    conversations.value.unshift(newConv)
    save('conversations', conversations.value)
    return newConv.id
  }

  function sendMessage(convId, senderId, text) {
    const conv = conversations.value.find((c) => c.id === Number(convId))
    if (!conv || !text.trim()) return

    const now = new Date()
    const time = now.toTimeString().slice(0, 5)
    conv.messages.push({
      id: Date.now(),
      sender_id: Number(senderId),
      text: text.trim(),
      time
    })
    save('conversations', conversations.value)
  }

  return {
    reviews,
    conversations,
    orders,
    createOrder,
    getUnreviewedOrders,
    getReviewsBySeller,
    getAverageRating,
    addReview,
    getUserConversations,
    ensureConversation,
    sendMessage
  }
})