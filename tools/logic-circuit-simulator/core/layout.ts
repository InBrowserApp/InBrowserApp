import type { Circuit, Reading } from "./circuit"

const cardWidth = 128
const cardHeight = 92
const rowGap = 28
const inset = 29
const routeSpace = 12

function pinY(count: number, index: number) {
  return count === 1 ? cardHeight / 2 : 25 + index * 42
}

function layoutCircuit(
  circuit: Circuit,
  readings: Map<number, Reading>,
  compact = false
) {
  const partWidth = compact ? 90 : cardWidth
  const columnGap = compact ? 24 : 64
  const horizontalInset = compact ? 14 : inset
  const gateDepth = Math.max(
    0,
    ...circuit
      .filter(({ part }) => part !== "output")
      .map(({ id }) => readings.get(id)!.depth)
  )
  const columns = new Map<number, Circuit>()
  for (const part of circuit) {
    const column =
      part.part === "output" ? gateDepth + 1 : readings.get(part.id)!.depth
    const cards = columns.get(column) ?? []
    cards.push(part)
    columns.set(column, cards)
  }

  const height =
    Math.max(1, ...Array.from(columns.values(), (cards) => cards.length)) *
      (cardHeight + rowGap) -
    rowGap +
    inset * 2
  const width =
    (Math.max(0, ...columns.keys()) + 1) * (partWidth + columnGap) -
    columnGap +
    horizontalInset * 2
  const positions = new Map<number, { x: number; y: number }>()
  for (const [column, cards] of columns) {
    const top = (height - cards.length * (cardHeight + rowGap) + rowGap) / 2
    cards.forEach(({ id }, index) => {
      positions.set(id, {
        x: horizontalInset + column * (partWidth + columnGap),
        y: top + index * (cardHeight + rowGap),
      })
    })
  }

  const connections = circuit.flatMap(({ id, pins }) => {
    const target = positions.get(id)!
    return pins.flatMap((source, index) => {
      if (source === null) return []
      const start = positions.get(source)!
      const fromX = start.x + partWidth
      return [
        {
          key: `${id}-${index}`,
          source,
          fromX,
          fromY: start.y + cardHeight / 2,
          toX: target.x,
          toY: target.y + pinY(pins.length, index),
          bypass: target.x - fromX > columnGap,
        },
      ]
    })
  })

  // Keep distinct signals on separate vertical tracks within each column gap.
  const tracks = new Map<number, Map<number, number>>()
  for (const { source, fromX, toX, bypass } of connections) {
    if (!bypass) continue
    for (const gap of [fromX, toX - columnGap]) {
      const sources = tracks.get(gap) ?? new Map<number, number>()
      if (!sources.has(source)) sources.set(source, sources.size + 1)
      tracks.set(gap, sources)
    }
  }

  function trackX(gap: number, source: number) {
    const sources = tracks.get(gap)!
    return gap + (columnGap * sources.get(source)!) / (sources.size + 1)
  }

  const lanes = new Map<number, number>()
  const wires = connections.map(
    ({ key, source, fromX, fromY, toX, toY, bypass }) => {
      const bend = columnGap / 2
      let path = `M ${fromX} ${fromY} C ${fromX + bend} ${fromY}, ${toX - bend} ${toY}, ${toX} ${toY}`
      if (bypass) {
        // Route below unrelated components in the intermediate columns.
        const track = lanes.get(source) ?? lanes.size
        lanes.set(source, track)
        const lane = height - inset / 2 + track * routeSpace
        path = `M ${fromX} ${fromY} H ${trackX(fromX, source)} V ${lane} H ${trackX(toX - columnGap, source)} V ${toY} H ${toX}`
      }
      return { key, path, signal: readings.get(source)!.signal }
    }
  )

  return {
    width,
    height: height + lanes.size * routeSpace,
    partWidth,
    positions,
    wires,
  }
}

export { cardHeight, layoutCircuit, pinY }
