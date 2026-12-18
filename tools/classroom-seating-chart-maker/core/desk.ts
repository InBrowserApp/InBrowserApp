export function readNames(raw: string) {
  return raw
    .replace(/\p{Bidi_Control}/gu, "")
    .split(/\r\n?|\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}
export function shuffle(seats: string[], locks: Set<number>) {
  const next = seats.slice()
  const free = seats.map((_, i) => i).filter((i) => !locks.has(i))
  for (let i = free.length - 1; i > 0; i--) {
    const a = free[i]!,
      b = free[Math.floor(Math.random() * (i + 1))]!
    const name = next[a]!
    next[a] = next[b]!
    next[b] = name
  }
  return next
}
