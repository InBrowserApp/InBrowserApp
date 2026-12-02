const pinCount = {
  input: 0,
  output: 1,
  and: 2,
  or: 2,
  xor: 2,
  not: 1,
  nand: 2,
  nor: 2,
  xnor: 2,
} as const

type Part = keyof typeof pinCount
type Bit = 0 | 1
type Signal = Bit | null
type Component = {
  id: number
  part: Part
  label: string
  pins: (number | null)[]
  bit: Bit
}
type Circuit = Component[]
type InputPin = { id: number; index: number }
type Reading = { signal: Signal; depth: number }

const partTypes = Object.keys(pinCount) as Part[]

function addComponent(circuit: Circuit, part: Part): Circuit {
  const id = (circuit.at(-1)?.id ?? 0) + 1
  const prefix =
    part === "input" ? "I" : part === "output" ? "Q" : part.toUpperCase() + " "
  return [
    ...circuit,
    {
      id,
      part,
      label: prefix + id,
      pins: Array(pinCount[part]).fill(null),
      bit: 0,
    },
  ]
}

function toggleInput(circuit: Circuit, id: number): Circuit {
  return circuit.map((part) =>
    part.id === id ? { ...part, bit: invert(part.bit) } : part
  )
}

function removeComponent(circuit: Circuit, id: number): Circuit {
  return circuit
    .filter((part) => part.id !== id)
    .map((part) => ({
      ...part,
      pins: part.pins.map((source) => (source === id ? null : source)),
    }))
}

function changeWire(
  circuit: Circuit,
  pin: InputPin,
  source: number | null
): Circuit | null {
  const byId = new Map(circuit.map((part) => [part.id, part]))
  const seen = new Set<number>()

  function feedsFrom(id: number): boolean {
    if (id === pin.id) return true
    if (seen.has(id)) return false
    seen.add(id)
    return byId
      .get(id)!
      .pins.some((upstream) => upstream !== null && feedsFrom(upstream))
  }

  if (source !== null && feedsFrom(source)) return null
  return circuit.map((part) =>
    part.id === pin.id
      ? {
          ...part,
          pins: part.pins.map((current, index) =>
            index === pin.index ? source : current
          ),
        }
      : part
  )
}

function invert(bit: Bit): Bit {
  return bit === 0 ? 1 : 0
}

function evaluate(part: Component, inputs: Signal[]): Signal {
  const [a = null, b = null] = inputs
  switch (part.part) {
    case "input":
      return part.bit
    case "output":
      return a
    case "not":
      return a === null ? null : invert(a)
    case "and":
    case "nand":
      if (a === 0 || b === 0) return part.part === "and" ? 0 : 1
      if (a === 1 && b === 1) return part.part === "and" ? 1 : 0
      return null
    case "or":
    case "nor":
      if (a === 1 || b === 1) return part.part === "or" ? 1 : 0
      if (a === 0 && b === 0) return part.part === "or" ? 0 : 1
      return null
    case "xor":
    case "xnor":
      if (a === null || b === null) return null
      return (a === b) === (part.part === "xnor") ? 1 : 0
  }
}

function simulate(circuit: Circuit): Map<number, Reading> {
  const byId = new Map(circuit.map((part) => [part.id, part]))
  const readings = new Map<number, Reading>()

  function read(id: number): Reading {
    const cached = readings.get(id)
    if (cached) return cached

    const part = byId.get(id)!
    const inputs = part.pins.map((source) =>
      source === null ? { signal: null, depth: 0 } : read(source)
    )
    const reading = {
      signal: evaluate(
        part,
        inputs.map(({ signal }) => signal)
      ),
      depth:
        part.part === "input"
          ? 0
          : Math.max(0, ...inputs.map(({ depth }) => depth)) + 1,
    }
    readings.set(id, reading)
    return reading
  }

  for (const { id } of circuit) read(id)
  return readings
}

export {
  addComponent,
  changeWire,
  partTypes,
  removeComponent,
  simulate,
  toggleInput,
}
export type { Bit, Circuit, Component, InputPin, Part, Reading, Signal }
