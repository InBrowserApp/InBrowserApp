export const durations = [1, 5, 10, 30] as const
type Duration = (typeof durations)[number]
type Run = {
  duration: Duration
  phase: "start" | "active" | "done" | "interrupted"
  start: number
  left: number
  counts: number[]
  best: Partial<Record<Duration, number>>
}

export function ready(duration: Duration, best: Run["best"] = {}): Run {
  return {
    duration,
    best,
    phase: "start",
    left: duration,
    start: 0,
    counts: Array(duration).fill(0),
  }
}

export function total(counts: number[]) {
  return counts.reduce((sum, n) => sum + n, 0)
}

export function advance(
  run: Run,
  now: number,
  action: "click" | "tick" | "interrupt"
): Run {
  const { duration, phase, counts, best } = run
  if (phase === "start") {
    if (action !== "click") return run
    return {
      ...run,
      phase: "active",
      start: now,
      counts: counts.map((_, i) => (i === 0 ? 1 : 0)),
    }
  }
  if (phase !== "active") return run
  const elapsed = now - run.start
  // Check the deadline on input as well as ticks, even in a throttled tab.
  if (elapsed >= duration * 1000) {
    const score = total(counts) / duration
    return {
      ...run,
      phase: "done",
      left: 0,
      best: { ...best, [duration]: Math.max(best[duration] ?? 0, score) },
    }
  }
  if (action === "interrupt")
    return { ...ready(duration, best), phase: "interrupted" }
  const left = Math.ceil((duration * 1000 - elapsed) / 100) / 10
  if (action === "tick") return left === run.left ? run : { ...run, left }
  const second = Math.floor(elapsed / 1000)
  return {
    ...run,
    left,
    counts: counts.map((n, i) => (i === second ? n + 1 : n)),
  }
}
