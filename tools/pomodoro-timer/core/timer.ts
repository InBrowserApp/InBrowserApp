import { parseNumber } from "@workspace/localized-number"

export const phases = ["focus", "shortBreak", "longBreak"] as const
type Phase = (typeof phases)[number]
export type Timer = {
  phase: Phase
  completed: number
  endsAt: number
  pausedMs: number
  finished: boolean
  minutes: Record<Phase, string>
  sound: boolean
}

export const initial: Timer = {
  phase: "focus",
  completed: 0,
  endsAt: 0,
  pausedMs: 0,
  finished: false,
  minutes: { focus: "25", shortBreak: "5", longBreak: "15" },
  sound: true,
}

export function duration(text: string, lang: string) {
  const parsed = parseNumber(
    text.replace(/[０-９]/g, (ch) => ch.normalize("NFKC")),
    lang
  )
  if (parsed.kind !== "valid") return 0
  const n = parsed.value
  return Number.isInteger(n) && n >= 1 && n <= 99 ? n * 60000 : 0
}

export function formatTime(ms: number) {
  const seconds = Math.ceil(ms / 1000)
  return (
    String(Math.floor(seconds / 60)).padStart(2, "0") +
    ":" +
    String(seconds % 60).padStart(2, "0")
  )
}

export function selectPhase(timer: Timer, phase: Phase): Timer {
  return { ...timer, phase, endsAt: 0, pausedMs: 0, finished: false }
}

export function start(timer: Timer, now: number, durationMs: number): Timer {
  return {
    ...timer,
    completed:
      timer.phase === "focus" && timer.completed === 4 ? 0 : timer.completed,
    endsAt: now + (timer.pausedMs || durationMs),
    pausedMs: 0,
    finished: false,
  }
}

// A late wake-up ends just one interval. The next one needs a fresh Start.
export function finish(timer: Timer): Timer {
  const focus = timer.phase === "focus"
  const completed = timer.completed + (focus ? 1 : 0)
  const phase = !focus ? "focus" : completed === 4 ? "longBreak" : "shortBreak"
  return { ...selectPhase(timer, phase), completed, finished: true }
}

export function pause(timer: Timer, now: number): Timer {
  if (now >= timer.endsAt) return finish(timer)
  return { ...timer, pausedMs: timer.endsAt - now, endsAt: 0 }
}
