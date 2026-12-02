<script setup>
// Data comes in through props, user actions go out through emit
defineProps({
  habit: { type: Object, required: true },
  done: { type: Boolean, default: false },
  showDelete: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle', 'remove'])
</script>

<template>
  <article class="habit-card" :class="{ done }">
    <button
      class="check"
      type="button"
      :aria-pressed="done"
      :aria-label="done ? 'Mark as not done' : 'Mark as done'"
      @click="emit('toggle', habit.id)"
    >
      {{ done ? '✓' : '' }}
    </button>

    <span class="emoji">{{ habit.emoji }}</span>
    <RouterLink :to="`/habits/${habit.id}`" class="name">{{ habit.name }}</RouterLink>

    <button v-if="showDelete" class="remove" type="button" @click="emit('remove', habit.id)">
      Delete
    </button>
  </article>
</template>

<style scoped>
.habit-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.habit-card.done {
  background: #f1faf3;
  border-color: #c3e6cb;
}

.check {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border: 2px solid var(--border);
  border-radius: 50%;
  background: #fff;
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
}

.done .check {
  background: var(--done);
  border-color: var(--done);
}

.emoji {
  font-size: 1.4rem;
}

.name {
  flex: 1;
  font-weight: 600;
  color: var(--text);
  text-decoration: none;
  overflow-wrap: anywhere;
}

.name:hover {
  color: var(--accent-dark);
}

.done .name {
  color: var(--muted);
  text-decoration: line-through;
}

.remove {
  padding: 6px 10px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #fff;
  color: #c92a2a;
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
}

.remove:hover {
  background: #fff5f5;
}
</style>
