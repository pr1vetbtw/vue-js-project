<template>
  <header class="navbar">
    <div class="navbar-inner">
      <RouterLink to="/" class="logo">HabitFlow</RouterLink>
      <nav class="links">
        <RouterLink to="/">Today</RouterLink>
        <RouterLink to="/habits">Habits</RouterLink>
        <RouterLink to="/stats">Stats</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background: var(--card);
  border-bottom: 1px solid var(--border);
}

.navbar-inner {
  max-width: 640px;
  margin: 0 auto;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.logo {
  font-weight: 800;
  font-size: 1.2rem;
  color: var(--accent);
  text-decoration: none;
}

.links {
  display: flex;
  gap: 4px;
}

.links a {
  padding: 6px 12px;
  border-radius: 8px;
  color: var(--text);
  text-decoration: none;
  font-size: 0.95rem;
}

.links a:hover {
  background: var(--accent-soft);
}

/* RouterLink adds this class to the link of the current page */
.links a.router-link-exact-active {
  background: var(--accent-soft);
  color: var(--accent-dark);
  font-weight: 600;
}

@media (max-width: 480px) {
  .links a {
    padding: 6px 8px;
    font-size: 0.85rem;
  }
}
</style>
