type State = "0" | "1" | "x" | "z"
type Signal = {
  name: string
  wave: string
  states: State[]
}

function parseWaveform(input: string) {
  const clean = input.toLowerCase().replace(/\s+/g, "")
  if (!clean) return { kind: "empty" } as const
  if (/[^01xz.]/.test(clean)) return { kind: "invalid" } as const

  let prior: State = "x"
  const states = Array.from(clean, (token) => {
    if (token !== ".") prior = token as State
    return prior
  })
  const wave = clean.startsWith(".") ? "x" + clean.slice(1) : clean
  return { kind: "valid", wave, states } as const
}

function waveJson(signals: Signal[]) {
  return (
    JSON.stringify(
      { signal: signals.map(({ name, wave }) => ({ name, wave })) },
      null,
      2
    ) + "\n"
  )
}

export { parseWaveform, waveJson }
export type { Signal, State }
