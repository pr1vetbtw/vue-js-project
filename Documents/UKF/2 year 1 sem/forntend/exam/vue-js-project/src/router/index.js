import { createRouter, createWebHashHistory } from 'vue-router'
import TodayView from '@/views/TodayView.vue'
import HabitsView from '@/views/HabitsView.vue'
import HabitDetailView from '@/views/HabitDetailView.vue'
import StatsView from '@/views/StatsView.vue'
import AboutView from '@/views/AboutView.vue'

// Hash history (#/habits) works on GitHub Pages without extra server settings
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'today', component: TodayView },
    { path: '/habits', name: 'habits', component: HabitsView },
    // ":id" is a parameter, e.g. #/habits/1764650000000
    { path: '/habits/:id', name: 'habit-detail', component: HabitDetailView },
    { path: '/stats', name: 'stats', component: StatsView },
    { path: '/about', name: 'about', component: AboutView },
    // unknown address -> back to the home page (avoids a "no match" warning)
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
