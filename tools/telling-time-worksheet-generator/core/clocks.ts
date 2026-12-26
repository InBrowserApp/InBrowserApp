export const intervals = { hour: 60, half: 30, quarter: 15, five: 5, minute: 1 }
export type Interval = keyof typeof intervals

function shuffled(count: number) {
  const values = Array.from({ length: count }, (_, i) => i)
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[values[i], values[j]] = [values[j]!, values[i]!]
  }
  return values
}

export function generate(interval: Interval) {
  const step = intervals[interval]
  // Cover each hour once, balancing the minute marks independently.
  const slots = 60 / step
  const minutes = shuffled(Math.max(12, slots))
  return shuffled(12).map((hour, i) => hour * 60 + (minutes[i]! % slots) * step)
}

export function clock(total: number) {
  const minutes = total % 60
  return {
    text:
      (Math.floor(total / 60) || 12) + ":" + String(minutes).padStart(2, "0"),
    hourAngle: total / 2,
    minuteAngle: minutes * 6,
  }
}
