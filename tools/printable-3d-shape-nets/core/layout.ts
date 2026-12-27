// Letters identify vertices of the folded solid, in cyclic face order.
// Each face after the first opens along its first edge, reversing an exposed edge.
export const nets = {
  cube: ["ABCD", "BAEF", "CBFG", "DCGH", "ADHE", "HGFE"],
  tetrahedron: ["ABC", "BAD", "CBD", "ACD"],
  octahedron: ["ABC", "CBD", "CDE", "EDF", "EFA", "AFB", "ACE", "FDB"],
  pyramid: ["ABCD", "BAE", "CBE", "DCE", "ADE"],
  prism: ["ABCD", "BAE", "DCF", "ADFE", "CBEF"],
}

export type Settings = {
  paper: "a4" | "letter"
  shape: keyof typeof nets
  edge: string
  tabs: boolean
  letters: boolean
}
export const initial: Settings = {
  paper: "a4",
  shape: "cube",
  edge: "40",
  tabs: true,
  letters: true,
}

type Point = { x: number; y: number }
type Edge = [Point, Point]

// Local coordinates along a unit edge and towards its face.
function at([a, b]: Edge, along: number, inward: number) {
  const dx = b.x - a.x,
    dy = b.y - a.y
  return {
    x: a.x + along * dx - inward * dy,
    y: a.y + along * dy + inward * dx,
  }
}

function unfold(faces: string[]) {
  const border = new Map<string, Edge>()
  const hinges: Edge[] = []
  for (const face of faces) {
    const parent = face[1]! + face[0]!
    const join = border.get(parent)
    if (join) {
      hinges.push(join)
      border.delete(parent)
    }
    const base: Edge = join
      ? [join[1], join[0]]
      : [
          { x: 0, y: 0 },
          { x: 1, y: 0 },
        ]
    const corners =
      face.length === 3
        ? [...base, at(base, 0.5, Math.sqrt(3) / 2)]
        : [...base, at(base, 1, 1), at(base, 0, 1)]
    for (let i = join ? 1 : 0; i < face.length; i++) {
      const next = (i + 1) % face.length
      border.set(face[i]! + face[next]!, [corners[i]!, corners[next]!])
    }
  }
  return { border, hinges }
}

export function layout({ paper, shape, edge, tabs, letters }: Settings) {
  const [width, height] =
    paper === "a4" ? ([210, 297] as const) : ([215.9, 279.4] as const)
  const faces = nets[shape]
  const { border, hinges } = unfold(faces)
  const cuts: Point[][] = []
  const folds = [...hinges]
  const labels: { point: Point; text: string }[] = []
  for (const [key, side] of border) {
    // Process each matching pair once, putting a tab on just one side.
    if (key[0]! > key[1]!) continue
    const mate = border.get(key[1]! + key[0]!)!
    if (letters) {
      const text = String.fromCharCode(65 + labels.length / 2)
      for (const pair of [side, mate])
        labels.push({ text, point: at(pair, 0.5, 0.13) })
    }
    cuts.push(mate)
    if (tabs) {
      folds.push(side)
      // Taper below 30 degrees to keep adjacent tabs clear inside 60-degree corners.
      cuts.push([
        side[0],
        at(side, 0.27, -0.14),
        at(side, 0.73, -0.14),
        side[1],
      ])
    } else cuts.push(side)
  }
  const points = cuts.flat()
  const xs = points.map((p) => p.x),
    ys = points.map((p) => p.y)
  const left = Math.min(...xs),
    right = Math.max(...xs),
    top = Math.min(...ys),
    bottom = Math.max(...ys)
  const rotate = right - left > bottom - top
  const size = Number(edge)
  function position(p: Point) {
    const x = (p.x - (left + right) / 2) * size
    const y = (p.y - (top + bottom) / 2) * size
    return {
      x: width / 2 + (rotate ? -y : x),
      y: (height - 26) / 2 + (rotate ? x : y),
    }
  }
  const path = (line: Point[]) =>
    "M" +
    line
      .map((p) => {
        const { x, y } = position(p)
        return x.toFixed(5) + " " + y.toFixed(5)
      })
      .join(" L")
  const squareY = height - 29
  const fontSize = Math.min(4, size * 0.115)
  // SVG and PDF both draw text from its baseline.
  function label(text: string, { x, y }: Point, size: number) {
    return { text, x, y: y + size * 0.35, size }
  }
  return {
    width,
    height,
    faces: faces.length,
    edges: hinges.length + border.size / 2,
    vertices: new Set(faces.join("")).size,
    cuts: cuts.map(path),
    folds: folds.map(path),
    squareY,
    labels: [
      label("20 mm", { x: 20, y: squareY + 10 }, 3.5),
      ...labels.map(({ text, point }) =>
        label(text, position(point), fontSize)
      ),
    ],
  }
}
export type Sheet = ReturnType<typeof layout>
