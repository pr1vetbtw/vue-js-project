// Date as text in the local time zone, e.g. "2026-12-02"
export function getDateString(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// The last `count` days as text, oldest first, today is the last item
export function getLastDays(count) {
  const days = []
  for (let i = count - 1; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    days.push(getDateString(date))
  }
  return days
}
