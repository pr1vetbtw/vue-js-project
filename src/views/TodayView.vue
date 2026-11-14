<script setup>
import { useHabitsStore } from '@/stores/habits'
import HabitCard from '@/components/HabitCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const store = useHabitsStore()

const todayText = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
</script>

<template>
  <h1>Today</h1>
  <p class="subtitle">
    {{ todayText }}
    <template v-if="store.totalHabits > 0">
      · {{ store.doneTodayCount }} of {{ store.totalHabits }} done
    </template>
  </p>

  <ul v-if="store.totalHabits > 0" class="list">
    <li v-for="habit in store.habits" :key="habit.id">
      <HabitCard
        :habit="habit"
        :done="store.isDoneToday(habit)"
        @toggle="store.toggleToday"
      />
    </li>
  </ul>

  <EmptyState
    v-else
    title="You don't have any habits yet"
    text="Add your first habit and start tracking it every day."
  >
    <RouterLink to="/habits" class="btn">Add a habit</RouterLink>
  </EmptyState>
</template>
