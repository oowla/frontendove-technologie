<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useItemsStore } from '../stores/items'
import { useSocialStore } from '../stores/social'
import SectionTitle from '../components/SectionTitle.vue'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const itemsStore = useItemsStore()
const socialStore = useSocialStore()

const messageText = ref('')

const myId = computed(() => auth.currentUser?.id)
const activeConvId = computed(() => (route.params.id ? Number(route.params.id) : null))

const conversations = computed(() =>
  myId.value ? socialStore.getUserConversations(myId.value) : []
)

const activeConversation = computed(() =>
  conversations.value.find((c) => c.id === activeConvId.value) || null
)

function getOtherUser(conv) {
  const otherId = conv.buyer_id === myId.value ? conv.seller_id : conv.buyer_id
  return auth.getUserById(otherId) || { username: 'deleted_user' }
}

function getItemInfo(itemId) {
  return itemsStore.getItemById(itemId) || { title: 'Item', images: ['images/no-image.jpg'] }
}

function handleSend() {
  if (!activeConversation.value || !messageText.value.trim()) return
  socialStore.sendMessage(activeConversation.value.id, myId.value, messageText.value)
  messageText.value = ''
}
</script>

<template>
  <main class="messages-main" style="margin: 40px auto; max-width: 1200px;">
    <SectionTitle title="Inbox" />

    <div class="messages-container">
      <aside class="conversations-list">
        <div class="conversations-header">
          <h3>Your Chats</h3>
        </div>

        <template v-if="conversations.length > 0">
          <div
            v-for="conv in conversations"
            :key="conv.id"
            class="conversation-item"
            :class="{ active: conv.id === activeConvId }"
            @click="router.push(`/messages/${conv.id}`)"
          >
            <img
              :src="getItemInfo(conv.item_id).images?.[0] || 'images/no-image.jpg'"
              class="avatar"
              alt="Item"
            />
            <div class="conv-info">
              <div class="conv-top">
                <span class="conv-name">@{{ getOtherUser(conv).username }}</span>
              </div>
              <span class="conv-item-name">{{ getItemInfo(conv.item_id).title }}</span>
            </div>
          </div>
        </template>

        <p v-else style="padding: 20px; color: var(--grey); font-size: 14px;">
          No active conversations.
        </p>
      </aside>

      <section class="chat-area">
        <template v-if="activeConversation">
          <div class="chat-header">
            <div class="chat-header-info">
              <h3>@{{ getOtherUser(activeConversation).username }}</h3>
              <span>
                Regarding:
                <RouterLink
                  :to="`/item/${activeConversation.item_id}`"
                  style="color: var(--dark-charcoal);"
                >
                  {{ getItemInfo(activeConversation.item_id).title }}
                </RouterLink>
              </span>
            </div>
          </div>

          <div class="chat-history">
            <template v-if="activeConversation.messages.length > 0">
              <div
                v-for="msg in activeConversation.messages"
                :key="msg.id"
                class="message-wrapper"
                :class="msg.sender_id === myId ? 'sent' : 'received'"
              >
                <div class="message bubble">{{ msg.text }}</div>
                <span class="msg-time">{{ msg.time }}</span>
              </div>
            </template>
            <p v-else style="text-align: center; color: var(--grey); margin-top: 50px;">
              No messages yet. Send a message to start!
            </p>
          </div>

          <form class="chat-input-area" @submit.prevent="handleSend">
            <input
              v-model="messageText"
              type="text"
              placeholder="Write a message..."
              required
            />
            <button type="submit" class="btn-primary">SEND</button>
          </form>
        </template>

        <div
          v-else
          style="flex: 1; display: flex; align-items: center; justify-content: center; color: var(--grey);"
        >
          Select a conversation from the left to start messaging.
        </div>
      </section>
    </div>
  </main>
</template>