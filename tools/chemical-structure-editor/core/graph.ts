export const elements = [
  "C",
  "H",
  "N",
  "O",
  "P",
  "S",
  "F",
  "Cl",
  "Br",
  "I",
  "B",
  "Si",
] as const
export const bondOrders = [1, 2, 3] as const

export type Element = (typeof elements)[number]
export type Order = (typeof bondOrders)[number]
export type Point = { x: number; y: number }
export type Atom = Point & { element: Element }
export type Bond = { from: number; to: number; order: Order }
export type Graph = { atoms: Atom[]; bonds: Bond[] }

export const width = 720
export const height = 420
export const center = { x: width / 2, y: height / 2 }
export const emptyGraph: Graph = { atoms: [], bonds: [] }

export function constrain(point: Point): Point {
  return {
    x: Math.max(24, Math.min(width - 24, point.x)),
    y: Math.max(24, Math.min(height - 24, point.y)),
  }
}

export function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

export function nearestAtom(graph: Graph, point: Point) {
  return nearest(graph.atoms, (atom) => distance(atom, point), 24)
}

export function bondPadding(atom: Atom, length: number) {
  return Math.min(length * 0.38, atom.element.length === 1 ? 16 : 21)
}

export function nearestBond(graph: Graph, point: Point, atom: number) {
  const radius =
    atom < 0 ? 15 : Math.min(15, distance(graph.atoms[atom]!, point) / 2)
  return nearest(
    graph.bonds,
    ({ from, to }) => {
      const a = graph.atoms[from]!
      const b = graph.atoms[to]!
      const dx = b.x - a.x
      const dy = b.y - a.y
      const ratio =
        ((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy)
      const length = Math.hypot(dx, dy)
      const fraction = Math.max(
        bondPadding(a, length) / length,
        Math.min(1 - bondPadding(b, length) / length, ratio)
      )
      return distance(point, { x: a.x + fraction * dx, y: a.y + fraction * dy })
    },
    radius
  )
}

function nearest<T>(items: T[], measure: (item: T) => number, radius: number) {
  let index = -1
  let best = radius
  items.forEach((item, candidate) => {
    const value = measure(item)
    if (value <= best) {
      index = candidate
      best = value
    }
  })
  return index
}

export function placeAtom(graph: Graph, point: Point, element: Element): Graph {
  const index = nearestAtom(graph, point)
  if (index < 0)
    return { ...graph, atoms: [...graph.atoms, { ...point, element }] }
  const atom = graph.atoms[index]!
  if (atom.element === element) return graph
  const atoms = [...graph.atoms]
  atoms[index] = { ...atom, element }
  return { ...graph, atoms }
}

export function moveAtom(graph: Graph, index: number, point: Point): Graph {
  const { atoms } = graph
  const atom = atoms[index]!
  if (
    distance(atom, point) < 1 ||
    atoms.some((atom, other) => other !== index && distance(atom, point) <= 24)
  )
    return graph
  const moved = [...atoms]
  moved[index] = { ...atom, ...point }
  return { ...graph, atoms: moved }
}

export function eraseAt(graph: Graph, point: Point): Graph {
  const index = nearestAtom(graph, point)
  const bond = nearestBond(graph, point, index)
  if (bond >= 0) {
    return {
      ...graph,
      bonds: graph.bonds.filter((_, current) => current !== bond),
    }
  }
  if (index >= 0) {
    const shifted = (atom: number) => (atom > index ? atom - 1 : atom)
    return {
      atoms: graph.atoms.filter((_, current) => current !== index),
      bonds: graph.bonds
        .filter(({ from, to }) => from !== index && to !== index)
        .map(({ from, to, order }) => ({
          from: shifted(from),
          to: shifted(to),
          order,
        })),
    }
  }
  return graph
}

export function changeBondOrder(
  graph: Graph,
  index: number,
  order: Order
): Graph {
  const bond = graph.bonds[index]!
  if (bond.order === order) return graph
  const bonds = [...graph.bonds]
  bonds[index] = { ...bond, order }
  return { ...graph, bonds }
}

export function connect(
  graph: Graph,
  start: Point,
  end: Point,
  order: Order
): Graph {
  const from = nearestAtom(graph, start)
  const to = nearestAtom(graph, end)
  if (
    distance(
      from < 0 ? start : graph.atoms[from]!,
      to < 0 ? end : graph.atoms[to]!
    ) <= 24
  )
    return graph
  const existing = graph.bonds.findIndex(
    (bond) =>
      (bond.from === from && bond.to === to) ||
      (bond.from === to && bond.to === from)
  )
  if (existing >= 0) return changeBondOrder(graph, existing, order)

  const atoms = [...graph.atoms]
  const appendCarbon = (point: Point) =>
    atoms.push({ ...point, element: "C" }) - 1
  const bond = {
    from: from < 0 ? appendCarbon(start) : from,
    to: to < 0 ? appendCarbon(end) : to,
    order,
  }
  return { atoms, bonds: [...graph.bonds, bond] }
}
