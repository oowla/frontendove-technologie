<script setup>
defineProps({
  variant: {
    type: String,
    default: 'error',
    validator: (value) => ['error', 'success', 'info'].includes(value)
  }
})
</script>

<template>
  <div
    class="alert-message"
    :class="`alert-message--${variant}`"
    :role="variant === 'error' ? 'alert' : 'status'"
  >
    <slot />
  </div>
</template>

<style scoped>
.alert-message {
  padding: 15px;
  margin-bottom: 20px;
  border: 1px solid;
  font-size: 14px;
  font-weight: bold;
  text-align: center;
}
.alert-message--error {
  background-color: #ffcccc;
  color: var(--red-crimson);
  border-color: var(--red-crimson);
}
.alert-message--success {
  background-color: #d4edda;
  color: #155724;
  border-color: #c3e6cb;
}
.alert-message--info {
  background-color: var(--white);
  color: var(--dark-charcoal);
  border-color: var(--dark-charcoal);
}
</style>
