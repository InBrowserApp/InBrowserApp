export const MIN_ENTRANTS = 2
export const MAX_ENTRANTS = 32

export type Format = "elimination" | "roundRobin"
export type Entrant = { name: string; seed: number }
export type Slot = Entrant | { winnerOf: number }
export type Fixture = { number: number; first: Slot; second: Slot }
export type Pairing = Fixture | { number: null; first: Slot; second: null }

export type Timing = {
  start: number | null
  matchLength: number
  changeover: number
  areas: number
}

type DrawRound = { pairings: Pairing[]; resting: Entrant | null }
export type ScheduledMatch = Fixture & {
  area: number
  startMinute: number
  endMinute: number
}
export type Round = DrawRound & { number: number; matches: ScheduledMatch[] }
export type Plan = { format: Format; rounds: Round[]; start: number | null }

export function readEntrants(text: string) {
  return text
    .split(/\r\n?|\n/)
    .map((name) => name.trim())
    .filter(Boolean)
}

function eliminationRounds(entrants: Entrant[]): DrawRound[] {
  let seeds = [1, 2]
  while (seeds.length < entrants.length) {
    const mirror = seeds.length * 2 + 1
    seeds = seeds.flatMap((seed) => [seed, mirror - seed])
  }

  let slots: (Slot | null)[] = seeds.map((seed) => entrants[seed - 1] ?? null)
  let match = 1
  const rounds: DrawRound[] = []
  while (slots.length > 1) {
    const pairings: Pairing[] = []
    const next: Slot[] = []
    for (let i = 0; i < slots.length; i += 2) {
      // Each first slot is a seed from the top half of the initial draw or a prior winner.
      const first = slots[i]!
      const second = slots[i + 1]
      if (second) {
        const number = match++
        pairings.push({ number, first, second })
        next.push({ winnerOf: number })
      } else {
        pairings.push({ number: null, first, second: null })
        next.push(first)
      }
    }
    rounds.push({ pairings, resting: null })
    slots = next
  }
  return rounds
}

function robinRounds(entrants: Entrant[]): DrawRound[] {
  const circle: (Entrant | null)[] = [...entrants]
  if (circle.length % 2 === 1) circle.push(null)
  let match = 1
  return Array.from({ length: circle.length - 1 }, () => {
    const pairings: Fixture[] = []
    let resting: Entrant | null = null
    for (let i = 0; i < circle.length / 2; i++) {
      const first = circle[i]!
      const second = circle[circle.length - i - 1]!
      if (first && second) pairings.push({ number: match++, first, second })
      else resting = first ?? second
    }
    // Keep one entrant fixed and rotate the remaining slots.
    circle.splice(1, 0, circle.pop()!)
    return { pairings, resting }
  })
}

export function makePlan(
  names: string[],
  format: Format,
  timing: Timing
): Plan {
  const entrants = names.map((name, index) => ({ name, seed: index + 1 }))
  const draw =
    format === "elimination"
      ? eliminationRounds(entrants)
      : robinRounds(entrants)
  const slotLength = timing.matchLength + timing.changeover
  let nextSlot = 0
  const rounds = draw.map((round, index) => {
    const matches = round.pairings
      .filter((pairing) => pairing.number !== null)
      .map((pairing, i) => {
        const slot = nextSlot + Math.floor(i / timing.areas)
        const startMinute = slot * slotLength
        return {
          ...pairing,
          area: (i % timing.areas) + 1,
          startMinute,
          endMinute: startMinute + timing.matchLength,
        }
      })
    nextSlot += Math.ceil(matches.length / timing.areas)
    return { ...round, number: index + 1, matches }
  })
  return { format, rounds, start: timing.start }
}
