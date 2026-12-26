import type { Diagram } from "./flows"

export const labelWidth = 158
export const labelHeight = 58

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
    return { flow, stops }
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
  const occupied = (s: Slot) => Math.max(s.visible ? labelHeight : 0, s.height)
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
  const bands = paths.map(({ flow, stops }) => {
    const points = stops.map((s) => ({
      x: x(s),
      y: s.y,
      // Keep the whole band horizontal beside other nodes' labels.
      pad:
        s.stage > 0 && s.stage < last && columns[s.stage]!.length > 1
          ? labelWidth / 2 + 5
          : 0,
    }))
    points[0]!.y = center(stops[0]!, stops[1]!, "right")
    points.at(-1)!.y = center(stops.at(-1)!, stops.at(-2)!, "left")
    const half = (flow.value * scale) / 2
    const d = `M${edge(points, -half)} L${edge([...points].reverse(), half)} Z`
    return { ...flow, d, guide: half < 0.5 ? `M${edge(points, 0)}` : null }
  })
  return {
    width: 320 + spacing * last,
    height,
    bands,
    boxes: visible.map((s) => ({ x: x(s), y: s.y, height: s.height })),
  }
}

// Both boundaries follow the same curve, preserving vertical thickness.
function edge(points: { x: number; y: number; pad: number }[], delta: number) {
  const first = points[0]!
  let path = `${first.x} ${first.y + delta}`
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!
    const b = points[i]!
    const direction = Math.sign(b.x - a.x)
    const from = a.x + direction * a.pad
    const to = b.x - direction * b.pad
    const mid = (from + to) / 2
    const y1 = a.y + delta
    const y2 = b.y + delta
    if (a.pad) path += ` L${from} ${y1}`
    path += ` C${mid} ${y1} ${mid} ${y2} ${to} ${y2}`
    if (b.pad) path += ` L${b.x} ${y2}`
  }
  return path
}
