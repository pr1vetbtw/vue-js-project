<script setup>
defineProps({
  title: { type: String, required: true },
  text: { type: String, default: '' },
})
</script>

<template>
  <div class="empty-state">
    <h2>{{ title }}</h2>
    <p v-if="text">{{ text }}</p>
    <!-- the parent page can put a button or link here -->
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  padding: 40px 20px;
  text-align: center;
  background: var(--card);
  border: 2px dashed var(--border);
  border-radius: var(--radius);
}

h2 {
  margin: 0 0 8px;
  font-size: 1.2rem;
}

p {
  margin: 0 0 16px;
  color: var(--muted);
}
</style>
