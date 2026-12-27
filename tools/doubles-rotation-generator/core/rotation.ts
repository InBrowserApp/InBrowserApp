type Pair<T> = [T, T]

// Fix one slot and rotate the remaining odd number of slots around it.
// Each of the length - 1 rotations covers a different set of pairings.
function circle<T>(items: T[], turn: number): Pair<T>[] {
  const n = items.length - 1
  const at = (i: number) => items[1 + ((turn + n + i) % n)]!
  return Array.from({ length: items.length / 2 }, (_, i) => [
    i ? at(-i) : items[0]!,
    at(i),
  ])
}

function leastRepeated<T>(items: T[], cost: (a: T, b: T) => number) {
  let best: Pair<T>[] = []
  let lowest = Infinity
  for (let i = 0; i < items.length - 1; i++) {
    const pairs = circle(items, i)
    const score = pairs.reduce((sum, [a, b]) => sum + cost(a, b), 0)
    if (score < lowest) {
      best = pairs
      lowest = score
      if (!score) break
    }
  }
  return best
}

export function rotation(count: number, courts: number, rounds: number) {
  const players = Array.from({ length: count }, (_, i) => i)
  const seats = courts * 4
  const games = players.map(() => 0)
  const partners = players.map(() => players.map(() => 0))
  const opponents = players.map(() => players.map(() => 0))
  const lastPlayed = players.map(() => -1)
  const schedule = Array.from({ length: rounds }, (_, r) => {
    let teams: Pair<number>[]
    if (count % seats === 0) {
      // Form partnerships across the entire roster before filling courts in batches.
      const batches = count / seats
      const pairs = circle(players, Math.floor(r / batches))
      teams = pairs.splice(((r % batches) * seats) / 2, seats / 2)
    } else if (count === seats + 1) {
      // A dummy in the fixed slot gives one different player a bye each round.
      teams = circle([-1, ...players], r).slice(1)
    } else {
      // Rotate ties in the queue so successive cycles mix the groups.
      const queue = players
        .map((i) => (i + r) % count)
        .sort(
          (a, b) =>
            games[a]! - games[b]! ||
            (count < 2 * seats ? lastPlayed[a]! - lastPlayed[b]! : 0)
        )
      teams = leastRepeated(queue.slice(0, seats), (a, b) => partners[a]![b]!)
    }
    for (const [a, b] of teams) {
      lastPlayed[a] = lastPlayed[b] = r
      games[a]!++
      games[b]!++
      partners[a]![b]!++
      partners[b]![a]!++
    }
    const rest = players.filter((i) => lastPlayed[i] !== r)
    const matches = leastRepeated(
      teams,
      ([a, b], [c, d]) =>
        opponents[a]![c]! +
        opponents[a]![d]! +
        opponents[b]![c]! +
        opponents[b]![d]!
    )
    for (const [left, right] of matches) {
      for (const a of left)
        for (const b of right) {
          opponents[a]![b]!++
          opponents[b]![a]!++
        }
    }
    matches.push(...matches.splice(0, r % courts))
    return { matches, rest }
  })
  return {
    schedule,
    games,
    partners: partners.map((row) => row.filter(Boolean).length),
  }
}

export function readPlayers(value: string) {
  return value
    .split(/[\r\n\u2028\u2029]+/)
    .map((s) =>
      s
        .normalize()
        .replace(/[\p{Bidi_Control}\u200b\ufeff]/gu, "")
        .trim()
        .replace(/\s+/g, " ")
    )
    .filter((name) => /[^\p{Default_Ignorable_Code_Point}\s]/u.test(name))
}
