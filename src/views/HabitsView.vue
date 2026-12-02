<script setup>
import { useHabitsStore } from '@/stores/habits'
import HabitCard from '@/components/HabitCard.vue'
import HabitForm from '@/components/HabitForm.vue'
import EmptyState from '@/components/EmptyState.vue'

const store = useHabitsStore()

function handleAdd({ name, emoji }) {
  store.addHabit(name, emoji)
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
        @remove="store.removeHabit"
      />
    </li>
  </ul>

  <EmptyState v-else title="The list is empty" text="Type a habit name above and press Add." />
</template>
