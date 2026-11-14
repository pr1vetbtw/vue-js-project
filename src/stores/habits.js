import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'habitflow-habits'

// Today's date as text in the local time zone, e.g. "2026-11-14"
function getTodayString() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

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
  // state: every habit is { id, name, emoji, completedDates: ["2026-11-14", ...] }
  const habits = ref(loadHabits())

  // getters
  const totalHabits = computed(() => habits.value.length)

  const doneTodayCount = computed(
    () => habits.value.filter((habit) => habit.completedDates.includes(getTodayString())).length,
  )

  // actions
  function isDoneToday(habit) {
    return habit.completedDates.includes(getTodayString())
  }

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
    const habit = habits.value.find((item) => item.id === id)
    if (!habit) return

    const today = getTodayString()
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

  return { habits, totalHabits, doneTodayCount, isDoneToday, addHabit, removeHabit, toggleToday }
})
