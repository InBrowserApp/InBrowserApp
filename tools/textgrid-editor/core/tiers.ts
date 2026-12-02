export type Entry = { start: number; end: number; label: string }
export type TierKind = "interval" | "point"
export type Tier = {
  kind: TierKind
  name: string
  start: number
  end: number
  entries: Entry[]
}
export type TextGrid = { start: number; end: number; tiers: Tier[] }

export const example: TextGrid = {
  start: 0,
  end: 2.4,
  tiers: [
    {
      kind: "interval",
      name: "Words",
      start: 0,
      end: 2.4,
      entries: [
        { start: 0, end: 0.25, label: "" },
        { start: 0.25, end: 0.92, label: "Hello" },
        { start: 0.92, end: 1.64, label: "world" },
        { start: 1.64, end: 2.4, label: "" },
      ],
    },
    {
      kind: "point",
      name: "Events",
      start: 0,
      end: 2.4,
      entries: [{ start: 0.25, end: 0.25, label: "Voice onset" }],
    },
  ],
}

export function makeTier(grid: TextGrid, kind: TierKind, name: string): Tier {
  const { start, end } = grid
  return {
    kind,
    name,
    start,
    end,
    entries:
      kind === "interval" && start < end ? [{ start, end, label: "" }] : [],
  }
}

export function insertAt(tier: Tier, time: number): Tier {
  if (!Number.isFinite(time)) return tier
  if (tier.kind === "point") {
    if (
      time < tier.start ||
      time > tier.end ||
      tier.entries.some((entry) => entry.start === time)
    ) {
      return tier
    }
    const entries = [...tier.entries, { start: time, end: time, label: "" }]
    entries.sort((a, b) => a.start - b.start)
    return { ...tier, entries }
  }

  const index = tier.entries.findIndex(
    (entry) => time > entry.start && time < entry.end
  )
  if (index < 0) return tier
  const entry = tier.entries[index]!
  const entries = [...tier.entries]
  entries.splice(
    index,
    1,
    { ...entry, end: time },
    { start: time, end: entry.end, label: "" }
  )
  return { ...tier, entries }
}

export function removeAt(tier: Tier, index: number): Tier {
  const entries = [...tier.entries]
  if (tier.kind === "point") {
    entries.splice(index, 1)
  } else {
    const left = entries[index]!
    const right = entries[index + 1]!
    entries.splice(index, 2, {
      start: left.start,
      end: right.end,
      label: left.label || right.label,
    })
  }
  return { ...tier, entries }
}
