import type { Sign, Vertex } from "@sabaki/go-board"
import { decodeFile, decodeProperties, parseSgf, stringifySgf } from "./sgf"
import type { Properties } from "./sgf"

export type Color = Exclude<Sign, 0>
export type Move = { color: Color; point: Vertex | null }
export type RecordNode = {
  parent: number | null
  children: number[]
  data: Properties
  raw?: Properties
  move?: Move
  setup: [Vertex, Sign][]
  nextColor?: Color
}
export type GoRecord = { size: number; nodes: RecordNode[] }

export const EXAMPLE_SGF = "(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))"

export function newRecord(size: number): GoRecord {
  return {
    size,
    nodes: [
      {
        parent: null,
        children: [],
        data: { FF: ["4"], GM: ["1"], CA: ["UTF-8"], SZ: [String(size)] },
        setup: [],
      },
    ],
  }
}

function pointAt(value: string, size: number): Vertex | undefined {
  if (!/^[a-y]{2}$/.test(value)) return undefined
  const point: Vertex = [value.charCodeAt(0) - 97, value.charCodeAt(1) - 97]
  return point[0] < size && point[1] < size ? point : undefined
}

function setupRange(value: string, size: number): Vertex[] | undefined {
  const [first, last, extra] = value.split(":")
  const start = pointAt(first!, size)
  const end = last === undefined ? start : pointAt(last, size)
  if (
    !start ||
    !end ||
    extra !== undefined ||
    end[0] < start[0] ||
    end[1] < start[1]
  )
    return undefined
  const result: Vertex[] = []
  for (let y = start[1]; y <= end[1]; y++) {
    for (let x = start[0]; x <= end[0]; x++) result.push([x, y])
  }
  return result
}

function readNode(
  data: Properties,
  parent: number | null,
  children: number[],
  size: number
): RecordNode | undefined {
  const moveKey = Object.hasOwn(data, "B") ? "B" : "W"
  const moves = data[moveKey]
  if ((data.B && data.W) || (moves && moves.length !== 1)) return undefined
  let move: Move | undefined
  if (moves) {
    const value = moves[0]!
    const isPass = value === "" || (value === "tt" && size <= 19)
    const point = isPass ? null : pointAt(value, size)
    if (point === undefined) return undefined
    move = { color: moveKey === "B" ? 1 : -1, point }
  }

  const setup: RecordNode["setup"] = []
  for (const [key, sign] of [
    ["AB", 1],
    ["AW", -1],
    ["AE", 0],
  ] as const) {
    for (const value of data[key] ?? []) {
      const points = setupRange(value, size)
      if (!points) return undefined
      for (const point of points) setup.push([point, sign])
    }
  }
  const toPlay = data.PL?.[0]
  const nextColor = toPlay === "B" ? 1 : toPlay === "W" ? -1 : undefined
  return { parent, children, data, move, setup, nextColor }
}

export function readRecord(input: string | ArrayBuffer): GoRecord | null {
  let source: string
  try {
    source = typeof input === "string" ? input : decodeFile(input)
  } catch {
    return null
  }

  const parsed = parseSgf(source)
  if (!parsed) return null
  const data = parsed.map((node) => decodeProperties(node.raw))
  const root = data[0]!
  if ((root.GM?.[0] ?? "1").trim() !== "1") return null
  const dimensions = (root.SZ?.[0] ?? "19").split(":")
  const size = Number(dimensions[0])
  if (
    !Number.isInteger(size) ||
    size < 2 ||
    size > 25 ||
    dimensions.length > 2 ||
    dimensions.some((value) => Number(value) !== size)
  )
    return null

  const nodes: RecordNode[] = []
  for (const [index, node] of parsed.entries()) {
    const item = readNode(data[index]!, node.parent, node.children, size)
    if (!item) return null
    nodes.push({ ...item, raw: node.raw })
  }
  return { size, nodes }
}

export function writeRecord(record: GoRecord) {
  return stringifySgf(record.nodes)
}

export function updateComment(
  record: GoRecord,
  cursor: number,
  comment: string
): GoRecord {
  const node = record.nodes[cursor]!
  if (comment === (node.data.C?.[0] ?? "")) return record
  const nodes = record.nodes.slice()
  const data = { ...node.data }
  const raw = { ...node.raw }
  delete raw.C
  if (comment) data.C = [comment]
  else delete data.C
  nodes[cursor] = { ...node, data, raw }
  return { ...record, nodes }
}

export function appendMove(record: GoRecord, cursor: number, move: Move) {
  const parent = record.nodes[cursor]!
  const property = move.color === 1 ? "B" : "W"
  const point = move.point
    ? String.fromCharCode(...move.point.map((value) => value + 97))
    : ""
  const existing = parent.children.find((child) => {
    const candidate = record.nodes[child]!.move
    return (
      candidate?.color === move.color &&
      candidate.point?.[0] === move.point?.[0] &&
      candidate.point?.[1] === move.point?.[1]
    )
  })
  if (existing !== undefined) return { record, cursor: existing }

  const nodes = record.nodes.slice()
  const id = nodes.length
  nodes[cursor] = { ...parent, children: [...parent.children, id] }
  nodes.push({
    parent: cursor,
    children: [],
    data: { [property]: [point] },
    move,
    setup: [],
  })
  return { record: { ...record, nodes }, cursor: id }
}

export function lastPosition(
  record: GoRecord,
  id: number,
  preferred: Readonly<Record<number, number>> = {}
) {
  let cursor = id
  let child = preferred[cursor] ?? record.nodes[cursor]!.children[0]
  while (child !== undefined) {
    cursor = child
    child = preferred[cursor] ?? record.nodes[cursor]!.children[0]
  }
  return cursor
}
