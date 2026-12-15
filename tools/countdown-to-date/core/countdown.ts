export type Target = { date: string; time: string; instant: Date | null }

function two(n: number) {
  return String(n).padStart(2, "0")
}
function localFields(d: Date) {
  return {
    date: [
      String(d.getFullYear()).padStart(4, "0"),
      two(d.getMonth() + 1),
      two(d.getDate()),
    ].join("-"),
    time: two(d.getHours()) + ":" + two(d.getMinutes()),
  }
}

export function localTarget(date: string, time: string): Target {
  const instant = new Date(date + "T" + time)
  const local = localFields(instant)
  // Date normalizes nonexistent times into the hour after a daylight-saving gap.
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    local.date !== date ||
    local.time !== time
  )
    return { date, time, instant: null }
  return { date, time, instant }
}

export function fromHash(hash: string): Target {
  const instant = new Date()
  if (hash.startsWith("#until=")) {
    const iso = hash.slice(7)
    const target = new Date(iso)
    if (
      !Number.isFinite(target.getTime()) ||
      target.toISOString() !== iso ||
      target.getSeconds() ||
      target.getMilliseconds() ||
      target.getFullYear() < 1 ||
      target.getFullYear() > 9999
    )
      return { date: "", time: "", instant: null }
    // Keep the exact instant if a shared time is in the second repeated hour.
    return { ...localFields(target), instant: target }
  }
  instant.setHours(24, 0, 0, 0)
  return { ...localFields(instant), instant }
}

export function remaining(end: number, now: number) {
  const seconds = Math.max(0, Math.ceil((end - now) / 1000))
  return {
    days: String(Math.floor(seconds / 86400)),
    hours: two(Math.floor(seconds / 3600) % 24),
    minutes: two(Math.floor(seconds / 60) % 60),
    seconds: two(seconds % 60),
  }
}
