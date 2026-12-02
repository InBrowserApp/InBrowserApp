export type Fret = number | null
export type Bar = Fret[][]
export type Tuning = "standard" | "dropD"
export type Tab = { bars: Bar[]; tuning: Tuning; tempo: number }

export const stringCount = 6
export const stepsPerBar = 8
export const maxFret = 24
export const minTempo = 30
export const maxTempo = 300

export const tunings = {
  standard: {
    labels: ["e", "B", "G", "D", "A", "E"],
    midi: [64, 59, 55, 50, 45, 40],
  },
  dropD: {
    labels: ["e", "B", "G", "D", "A", "D"],
    midi: [64, 59, 55, 50, 45, 38],
  },
}

export function emptyBar(): Bar {
  return Array.from({ length: stepsPerBar }, () =>
    Array<Fret>(stringCount).fill(null)
  )
}

export function exampleTab(): Tab {
  const first = emptyBar()
  const second = emptyBar()
  for (const [bar, root] of [
    [first, 0],
    [second, 3],
  ] as const) {
    for (const [step, string, fret] of [
      [0, 5, root],
      [1, 4, 2],
      [2, 3, 2],
      [3, 2, 0],
      [4, 1, 0],
      [5, 0, root],
      [6, 2, 0],
      [7, 3, 2],
    ] as const) {
      bar[step]![string] = fret
    }
  }
  return { bars: [first, second], tuning: "standard", tempo: 96 }
}

export function setFret(
  tab: Tab,
  bar: number,
  step: number,
  string: number,
  fret: Fret
): Tab {
  if (tab.bars[bar]![step]![string] === fret) return tab
  const bars = tab.bars.slice()
  const steps = bars[bar]!.slice()
  const frets = steps[step]!.slice()
  frets[string] = fret
  steps[step] = frets
  bars[bar] = steps
  return { ...tab, bars }
}

export function isFret(value: unknown): value is Fret {
  return (
    value === null ||
    (typeof value === "number" &&
      Number.isInteger(value) &&
      value >= 0 &&
      value <= maxFret)
  )
}

function isTab(value: unknown): value is Tab {
  if (!value || typeof value !== "object") return false
  const { bars, tempo, tuning } = value as Partial<Tab>
  return (
    (tuning === "standard" || tuning === "dropD") &&
    typeof tempo === "number" &&
    Number.isInteger(tempo) &&
    tempo >= minTempo &&
    tempo <= maxTempo &&
    Array.isArray(bars) &&
    bars.length > 0 &&
    bars.every(
      (bar) =>
        Array.isArray(bar) &&
        bar.length === stepsPerBar &&
        bar.every(
          (step: unknown) =>
            Array.isArray(step) &&
            step.length === stringCount &&
            step.every(isFret)
        )
    )
  )
}

export function restoreTab(text: string): Tab | undefined {
  try {
    const draft: unknown = JSON.parse(text)
    return isTab(draft) ? draft : undefined
  } catch {
    return undefined
  }
}

export function tabText(tab: Tab): string {
  const lines = tunings[tab.tuning].labels.map((label, string) => {
    const bars = tab.bars.map((bar) =>
      bar.map((step) => String(step[string] ?? "").padEnd(3, "-")).join("")
    )
    return `${label}|${bars.join("|")}|`
  })
  return `${tab.tempo} BPM · 4/4\n\n${lines.join("\n")}\n`
}
