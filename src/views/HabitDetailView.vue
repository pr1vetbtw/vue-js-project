<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHabitsStore } from '@/stores/habits'
import StatCard from '@/components/StatCard.vue'
import WeekStrip from '@/components/WeekStrip.vue'
import EmptyState from '@/components/EmptyState.vue'

const route = useRoute()
const store = useHabitsStore()

// the id in the address is text, but habit ids are numbers
const habit = computed(() => store.getHabitById(Number(route.params.id)))
</script>

<template>
  <RouterLink to="/habits" class="back">← Back to habits</RouterLink>

  <template v-if="habit">
    <h1>{{ habit.emoji }} {{ habit.name }}</h1>
    <p class="subtitle">
      {{ store.isDoneToday(habit) ? 'Done today' : 'Not done yet today' }}
    </p>

    <div class="stats">
      <StatCard label="Current streak" :value="store.getStreak(habit)" hint="days in a row" />
      <StatCard label="Total completions" :value="habit.completedDates.length" hint="days" />
    </div>

    <h2>Last 7 days</h2>
    <WeekStrip :completed-dates="habit.completedDates" />

    <button class="btn toggle" type="button" @click="store.toggleToday(habit.id)">
      {{ store.isDoneToday(habit) ? 'Mark as not done' : 'Mark as done today' }}
    </button>
  </template>

  <EmptyState v-else title="Habit not found" text="This habit does not exist or was deleted." />
</template>

<style scoped>
.back {
  display: inline-block;
  margin-bottom: 16px;
  color: var(--accent-dark);
  text-decoration: none;
  font-weight: 600;
}

.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 24px;
}

h2 {
  margin: 0 0 12px;
  font-size: 1.1rem;
}

.toggle {
  margin-top: 28px;
}
</style>
