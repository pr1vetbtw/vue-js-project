<script setup>
import { useHabitsStore } from '@/stores/habits'
import StatCard from '@/components/StatCard.vue'
import WeekStrip from '@/components/WeekStrip.vue'
import EmptyState from '@/components/EmptyState.vue'

const store = useHabitsStore()
</script>

<template>
  <h1>Statistics</h1>
  <p class="subtitle">See how you are doing.</p>

  <template v-if="store.totalHabits > 0">
    <div class="stats">
      <StatCard label="Habits" :value="store.totalHabits" />
      <StatCard
        label="Done today"
        :value="`${store.doneTodayCount} / ${store.totalHabits}`"
        :hint="`${store.todayPercent}%`"
      />
      <StatCard label="Total completions" :value="store.totalCompletions" hint="all habits" />
    </div>

    <h2>Last 7 days</h2>
    <ul class="list">
      <li v-for="habit in store.habits" :key="habit.id" class="row">
        <div class="row-top">
          <RouterLink :to="`/habits/${habit.id}`" class="row-name">
            {{ habit.emoji }} {{ habit.name }}
          </RouterLink>
          <span class="streak">Streak: {{ store.getStreak(habit) }}</span>
        </div>
        <WeekStrip :completed-dates="habit.completedDates" />
      </li>
    </ul>
  </template>

  <EmptyState v-else title="No statistics yet" text="Add a habit to see your statistics.">
    <RouterLink to="/habits" class="btn">Add a habit</RouterLink>
  </EmptyState>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 28px;
}

h2 {
  margin: 0 0 12px;
  font-size: 1.1rem;
}

.row {
  padding: 14px 16px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}

.row-name {
  font-weight: 600;
  color: var(--text);
  text-decoration: none;
  overflow-wrap: anywhere;
}

.row-name:hover {
  color: var(--accent-dark);
}

.streak {
  flex-shrink: 0;
  font-size: 0.85rem;
  color: var(--muted);
}

@media (max-width: 480px) {
  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
