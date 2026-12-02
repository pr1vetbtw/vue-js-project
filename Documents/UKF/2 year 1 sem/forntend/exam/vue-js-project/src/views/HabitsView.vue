<script setup>
import { ref, computed } from 'vue'
import { useHabitsStore } from '@/stores/habits'
import HabitCard from '@/components/HabitCard.vue'
import HabitForm from '@/components/HabitForm.vue'
import EmptyState from '@/components/EmptyState.vue'
import AppModal from '@/components/AppModal.vue'

const store = useHabitsStore()

// the habit the user wants to delete (null = no confirmation window)
const habitToDelete = ref(null)
const isModalOpen = computed(() => habitToDelete.value !== null)

function handleAdd({ name, emoji }) {
  store.addHabit(name, emoji)
}

function askToDelete(id) {
  habitToDelete.value = store.getHabitById(id) ?? null
}

function confirmDelete() {
  store.removeHabit(habitToDelete.value.id)
  habitToDelete.value = null
}

function cancelDelete() {
  habitToDelete.value = null
}
</script>

<template>
  <h1>Habits</h1>
  <p class="subtitle">Add and manage your daily habits.</p>

  <HabitForm @add="handleAdd" />

  <ul v-if="store.totalHabits > 0" class="list">
    <li v-for="habit in store.habits" :key="habit.id">
      <HabitCard
        :habit="habit"
        :done="store.isDoneToday(habit)"
        show-delete
        @toggle="store.toggleToday"
        @remove="askToDelete"
      />
    </li>
  </ul>

  <EmptyState v-else title="The list is empty" text="Type a habit name above and press Add." />

  <AppModal
    :open="isModalOpen"
    title="Delete this habit?"
    :text="habitToDelete ? `“${habitToDelete.name}” and its history will be removed.` : ''"
    confirm-text="Delete"
    @confirm="confirmDelete"
    @cancel="cancelDelete"
  />
</template>
