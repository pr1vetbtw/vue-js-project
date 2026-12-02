import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { getDateString } from '@/utils/dates'

const STORAGE_KEY = 'habitflow-habits'

// Read saved habits from the browser (or start with an empty list)
function loadHabits() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export const useHabitsStore = defineStore('habits', () => {
  // state: every habit is { id, name, emoji, completedDates: ["2026-12-02", ...] }
  const habits = ref(loadHabits())

  // getters
  const totalHabits = computed(() => habits.value.length)

  const doneTodayCount = computed(
    () => habits.value.filter((habit) => habit.completedDates.includes(getDateString())).length,
  )

  // percent of habits done today (0 when there are no habits)
  const todayPercent = computed(() => {
    if (totalHabits.value === 0) return 0
    return Math.round((doneTodayCount.value / totalHabits.value) * 100)
  })

  // how many times in total any habit was marked as done
  const totalCompletions = computed(() =>
    habits.value.reduce((sum, habit) => sum + habit.completedDates.length, 0),
  )

  // helper functions
  function isDoneToday(habit) {
    return habit.completedDates.includes(getDateString())
  }

  function getHabitById(id) {
    return habits.value.find((habit) => habit.id === id)
  }

  // number of days in a row (today counts, or yesterday if today is not done yet)
  function getStreak(habit) {
    const day = new Date()
    if (!habit.completedDates.includes(getDateString(day))) {
      day.setDate(day.getDate() - 1)
    }

    let streak = 0
    while (habit.completedDates.includes(getDateString(day))) {
      streak++
      day.setDate(day.getDate() - 1)
    }
    return streak
  }

  // actions
  function addHabit(name, emoji) {
    habits.value.push({
      id: Date.now(),
      name,
      emoji,
      completedDates: [],
    })
  }

  function removeHabit(id) {
    habits.value = habits.value.filter((habit) => habit.id !== id)
  }

  function toggleToday(id) {
    const habit = getHabitById(id)
    if (!habit) return

    const today = getDateString()
    if (habit.completedDates.includes(today)) {
      habit.completedDates = habit.completedDates.filter((date) => date !== today)
    } else {
      habit.completedDates.push(today)
    }
  }

  // save to localStorage every time the habits change
  watch(
    habits,
    (newHabits) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newHabits))
    },
    { deep: true },
  )

  return {
    habits,
    totalHabits,
    doneTodayCount,
    todayPercent,
    totalCompletions,
    isDoneToday,
    getHabitById,
    getStreak,
    addHabit,
    removeHabit,
    toggleToday,
  }
})
