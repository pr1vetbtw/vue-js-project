<script setup>
import { computed } from 'vue'
import { getLastDays } from '@/utils/dates'

// Shows the last 7 days; a filled circle means the habit was done that day
const props = defineProps({
  completedDates: { type: Array, required: true },
})

const days = computed(() =>
  getLastDays(7).map((date) => ({
    date,
    label: new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { weekday: 'short' }),
    done: props.completedDates.includes(date),
  })),
)
</script>

<template>
  <ul class="week-strip">
    <li v-for="day in days" :key="day.date" class="day">
      <span class="dot" :class="{ done: day.done }" :title="day.date">
        {{ day.done ? '✓' : '' }}
      </span>
      <span class="day-label">{{ day.label }}</span>
    </li>
  </ul>
</template>

<style scoped>
.week-strip {
  display: flex;
  justify-content: space-between;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.day {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.dot {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: 2px solid var(--border);
  border-radius: 50%;
  background: #fff;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 700;
}

.dot.done {
  background: var(--done);
  border-color: var(--done);
}

.day-label {
  font-size: 0.75rem;
  color: var(--muted);
}
</style>
