import type { Diagram } from "./flows"

type Slot = {
  stage: number
  value: number
  visible: boolean
  left: Map<Slot, number>
  right: Map<Slot, number>
  y: number
  rank: number
  height: number
}

export function layout({ nodes, flows, last }: Diagram) {
  const columns: Slot[][] = Array.from({ length: last + 1 }, () => [])
  function slot(stage: number, value: number, visible: boolean): Slot {
    const column = columns[stage]!
    const item: Slot = {
      stage,
      value,
      visible,
      left: new Map(),
      right: new Map(),
      rank: column.length,
      y: 0,
      height: 0,
    }
    column.push(item)
    return item
  }
  const visible = nodes.map((n) => slot(n.stage, n.value, true))
  // Reserve space in every skipped column so a long flow cannot run through a node.
  const paths = flows.map((flow) => {
    const start = visible[flow.source]!
    const end = visible[flow.target]!
    const stops = [start]
    for (let stage = start.stage + 1; stage < end.stage; stage++)
      stops.push(slot(stage, flow.value, false))
    stops.push(end)
    for (let i = 1; i < stops.length; i++) {
      stops[i - 1]!.right.set(stops[i]!, flow.value)
      stops[i]!.left.set(stops[i - 1]!, flow.value)
    }
    return stops
  })
  // Order each column by the average position of its neighbors to reduce crossings.
  function order(column: Slot[], side: "left" | "right") {
    const score = (s: Slot) =>
      [...s[side].keys()].reduce((sum, v) => sum + v.rank, 0) / s[side].size
    column.sort((a, b) => score(a) - score(b))
    column.forEach((s, i) => (s.rank = i))
  }
  for (let i = 1; i <= last; i++) order(columns[i]!, "left")
  for (let i = last - 1; i >= 0; i--) order(columns[i]!, "right")
  const scale =
    300 /
    Math.max(...columns.map((col) => col.reduce((sum, s) => sum + s.value, 0)))
  const occupied = (s: Slot) => Math.max(s.visible ? 58 : 0, s.height)
  const heights = columns.map((column) => {
    for (const s of column) s.height = s.value * scale
    return column.reduce((sum, s) => sum + occupied(s) + 18, 0)
  })
  const height = Math.ceil(Math.max(...heights))
  columns.forEach((column, i) => {
    let cursor = (height - heights[i]!) / 2 + 9
    for (const s of column) {
      s.y = cursor + occupied(s) / 2
      cursor += occupied(s) + 18
    }
  })
  const spacing = last === 1 ? 368 : 244
  const x = (s: Slot) => 160 + s.stage * spacing
  // Stack each end in the order in which the bands reach the next column.
  function center(s: Slot, other: Slot, side: "left" | "right") {
    const neighbors = s[side]
    let offset = neighbors.get(other)! / 2
    for (const [n, value] of neighbors) if (n.rank < other.rank) offset += value
    return s.y - s.height / 2 + offset * scale
  }
  const bands = paths.map((stops, i) => {
    const start = stops[0]!,
      end = stops.at(-1)!
    const ys = stops.map((s) => s.y)
    ys[0] = center(start, stops[1]!, "right")
    ys[ys.length - 1] = center(end, stops.at(-2)!, "left")
    // Trace both edges with identical curves. The vertical thickness stays
    // proportional to the amount even on steep bends.
    const half = (flows[i]!.value * scale) / 2
    const edge = (indices: number[], delta: number) => {
      const first = indices[0]!
      let path = `${x(stops[first]!)} ${ys[first]! + delta}`
      for (const [step, current] of indices.entries()) {
        if (!step) continue
        const previous = indices[step - 1]!
        const dest = x(stops[current]!)
        const middle = (x(stops[previous]!) + dest) / 2
        const y = ys[current]! + delta
        path += ` C${middle} ${ys[previous]! + delta} ${middle} ${y} ${dest} ${y}`
      }
      return path
    }
    const indices = stops.map((_, index) => index)
    const d = `M${edge(indices, -half)} L${edge(indices.reverse(), half)} Z`
    return { ...flows[i]!, d }
  })
  return {
    width: 320 + spacing * last,
    height,
    bands,
    boxes: visible.map((s) => ({ x: x(s), y: s.y, height: s.height })),
  }
}
