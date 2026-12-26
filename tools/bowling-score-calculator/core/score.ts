type Frame = { marks: string[]; total?: number; pending: boolean }
type Next = { frame: number; ball: number; pins: number; fresh: boolean }

function score(rolls: readonly number[]) {
  const frames: Frame[] = []
  let next: Next | undefined
  let total = 0
  let start = 0
  for (let frame = 1; frame <= 10; frame++) {
    const first = rolls[start] ?? 0
    const second = rolls[start + 1] ?? 0
    const strike = first === 10
    const spare = !strike && first + second === 10
    const last = frame === 10
    const count = last ? (strike || spare ? 3 : 2) : strike ? 1 : 2
    const marks: string[] = []
    for (let i = 0; i < count; i++) {
      // Only the tenth frame can start a new rack within the frame.
      const fresh = i === 0 || (i === 1 ? strike : spare || second === 10)
      const pins = fresh ? 10 : 10 - (i === 1 ? first : second)
      const hit = rolls[start + i]
      if (hit === undefined) {
        next ??= { frame, ball: i + 1, pins, fresh }
        break
      }
      marks.push(
        hit === pins ? (fresh ? "X" : "/") : hit === 0 ? "–" : String(hit)
      )
    }
    const needed = strike || spare ? 3 : 2
    const settled = start + needed <= rolls.length
    if (settled) {
      total += first + second + (needed === 3 ? rolls[start + 2]! : 0)
    }
    frames.push({
      marks,
      total: settled ? total : undefined,
      pending: !settled && (strike || spare),
    })
    start += count
  }
  return { frames, next, total }
}

export function game(rolls: readonly number[]) {
  const current = score(rolls)
  const best = [...rolls]
  let finish = current
  while (finish.next) {
    best.push(finish.next.pins)
    finish = score(best)
  }
  return { ...current, maximum: finish.total }
}

export function restore(text: string | null): number[] {
  if (!text) return []
  try {
    const saved: unknown = JSON.parse(text)
    if (!Array.isArray(saved) || saved.length > 21) return []
    const rolls: number[] = []
    for (const hit of saved) {
      const next = score(rolls).next
      if (!next || !Number.isInteger(hit) || hit < 0 || hit > next.pins)
        return []
      rolls.push(hit)
    }
    return rolls
  } catch {
    return []
  }
}
