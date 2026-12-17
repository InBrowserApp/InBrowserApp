export type Habit = { name: string; days: number[] }
export const dayMs = 86400000

// Map each local calendar date to an integer, independent of DST and time of day.
export function localDay(now = new Date()) {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / dayMs
}
export function monthStart(day: number, delta = 0) {
  const date = new Date(day * dayMs)
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + delta, 1) / dayMs
}
export function streak(days: Set<number>, today: number) {
  let count = 0
  let day = days.has(today) ? today : today - 1
  while (days.has(day--)) count++
  return count
}
export function historyText(habits: Habit[]) {
  return habits
    .map(({ name, days }) =>
      [
        name,
        ...days.map((d) => new Date(d * dayMs).toISOString().slice(0, 10)),
      ].join("\n")
    )
    .join("\n\n")
}
export function parseHabits(value: string): Habit[] {
  const items = JSON.parse(value || "[]")
  if (
    !Array.isArray(items) ||
    !items.every(
      (item) =>
        typeof item?.name === "string" &&
        Array.isArray(item.days) &&
        item.days.every(
          (n: unknown) =>
            typeof n === "number" &&
            Number.isInteger(n) &&
            n >= 0 &&
            n <= 2932896
        )
    )
  )
    throw new Error("Invalid habit history")
  return items
}
