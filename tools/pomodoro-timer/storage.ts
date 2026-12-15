import { duration, finish, initial, phases, type Timer } from "./core/timer"

const key = "pomodoro-timer"

export function restore(lang: string, now: number): Timer {
  try {
    const data = sessionStorage.getItem(key)
    if (!data) return initial
    const timer: Timer = JSON.parse(data)
    if (
      !phases.includes(timer.phase) ||
      !Number.isInteger(timer.completed) ||
      timer.completed < 0 ||
      timer.completed > 4 ||
      !Number.isSafeInteger(timer.endsAt) ||
      timer.endsAt < 0 ||
      !Number.isSafeInteger(timer.pausedMs) ||
      timer.pausedMs < 0 ||
      typeof timer.finished !== "boolean" ||
      typeof timer.sound !== "boolean" ||
      !phases.every((phase) => duration(timer.minutes[phase], lang))
    )
      return initial
    return timer.endsAt && timer.endsAt <= now ? finish(timer) : timer
  } catch {
    // Storage can be blocked or contain an unreadable previous session.
    return initial
  }
}

export function save(timer: Timer) {
  try {
    sessionStorage.setItem(key, JSON.stringify(timer))
  } catch {
    // The countdown also works in memory when tab storage is disabled.
  }
}
