<script setup>
// A confirmation window. The parent decides when it is open.
defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, required: true },
  text: { type: String, default: '' },
  confirmText: { type: String, default: 'Confirm' },
})

const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <div v-if="open" class="overlay" @click.self="emit('cancel')">
    <div class="modal" role="dialog" aria-modal="true" :aria-label="title">
      <h2>{{ title }}</h2>
      <p v-if="text">{{ text }}</p>

      <div class="actions">
        <button class="cancel" type="button" @click="emit('cancel')">Cancel</button>
        <button class="confirm" type="button" @click="emit('confirm')">{{ confirmText }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(43, 42, 51, 0.5);
}

.modal {
  width: 100%;
  max-width: 380px;
  padding: 24px;
  background: var(--card);
  border-radius: var(--radius);
}

h2 {
  margin: 0 0 8px;
  font-size: 1.2rem;
}

p {
  margin: 0 0 20px;
  color: var(--muted);
  overflow-wrap: anywhere;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.cancel,
.confirm {
  padding: 9px 16px;
  border-radius: 10px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.cancel {
  border: 1px solid var(--border);
  background: #fff;
  color: var(--text);
}

.confirm {
  border: none;
  background: #c92a2a;
  color: #fff;
}

.confirm:hover {
  background: #a61e1e;
}
</style>
