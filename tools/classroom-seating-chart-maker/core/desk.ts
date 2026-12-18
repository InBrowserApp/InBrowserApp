export function readNames(raw: string) {
  return raw
    .split(/\r\n?|\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

export function shuffle(seats: string[], locks: Set<number>) {
  const free = seats.map((_, i) => i).filter((i) => !locks.has(i))
  const next = seats.slice()
  function swap(a: number, b: number) {
    const name = next[a]!
    next[a] = next[b]!
    next[b] = name
  }
  // Retry an unchanged draw, including moves between duplicate or empty desks.
  for (let attempt = 0; attempt < 8; attempt++) {
    for (let i = free.length - 1; i > 0; i--) {
      swap(free[i]!, free[Math.floor(Math.random() * (i + 1))]!)
    }
    if (free.some((i) => next[i] !== seats[i])) return next
  }
  const other = free.find((i) => next[i] !== next[free[0]!])
  if (other !== undefined) swap(free[0]!, other)
  return next
}
