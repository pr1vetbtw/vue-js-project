<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])

const emojis = ['💧', '📚', '🏃', '🧘', '😴', '🥗', '✍️', '🎸']

// form fields, connected to the inputs with v-model
const name = ref('')
const emoji = ref(emojis[0])

function submit() {
  const trimmedName = name.value.trim()
  if (!trimmedName) return

  emit('add', { name: trimmedName, emoji: emoji.value })
  name.value = ''
}
</script>

<template>
  <form class="habit-form" @submit.prevent="submit">
    <select v-model="emoji" aria-label="Habit icon">
      <option v-for="item in emojis" :key="item" :value="item">{{ item }}</option>
    </select>

    <input
      v-model="name"
      type="text"
      maxlength="40"
      placeholder="New habit, e.g. Drink 2 liters of water"
      aria-label="Habit name"
    />

    <button class="btn" type="submit">Add</button>
  </form>
</template>

<style scoped>
.habit-form {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

select,
input {
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: #fff;
  font: inherit;
}

select {
  font-size: 1.2rem;
}

input {
  flex: 1;
  min-width: 0;
}

input:focus,
select:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

@media (max-width: 480px) {
  .habit-form {
    flex-wrap: wrap;
  }

  input {
    flex-basis: calc(100% - 70px);
  }

  .btn {
    width: 100%;
  }
}
</style>
