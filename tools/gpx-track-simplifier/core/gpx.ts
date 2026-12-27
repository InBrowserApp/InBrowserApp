import { SaxesParser } from "saxes"
import { gpxDistanceBetween, gpxTrackFeatures } from "@workspace/geospatial/gpx"
import TinyQueue from "tinyqueue"

type Point = {
  lat: number
  lon: number
  start: number
  end: number
  removedAt: number
}
export class TrackLimitError extends Error {}
export type Track = {
  xml: string
  segments: Point[][]
  total: number
  minimum: number
}

function coordinate(raw: string | undefined, limit: number) {
  const text = raw?.trim()
  if (
    !text ||
    !/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text) ||
    Math.abs(Number(text)) > limit
  )
    throw new Error("Invalid coordinate")
  return Number(text)
}

// Keep source spans so retained samples and vendor extensions need no reserialization.
export function readTrack(xml: string): Track {
  const parser = new SaxesParser({ xmlns: true })
  const segments: Point[][] = []
  const path: string[] = []
  let segment: Point[] | undefined
  let namespace = ""
  let start = 0
  let total = 0
  parser.on("doctype", () => {
    throw new Error("Unsupported doctype")
  })
  parser.on("opentagstart", () => {
    start = xml.lastIndexOf("<", parser.position - 1)
  })
  parser.on("opentag", (tag) => {
    if (!path.length) {
      if (
        tag.local !== "gpx" ||
        ![
          "",
          "http://www.topografix.com/GPX/1/0",
          "http://www.topografix.com/GPX/1/1",
        ].includes(tag.uri)
      )
        throw new Error("Invalid GPX")
      namespace = tag.uri
    }
    path.push(tag.uri === namespace ? tag.local : "")
    if (path.length === 3 && path.join("/") === "gpx/trk/trkseg")
      segment = undefined
    if (path.length === 4 && path.join("/") === "gpx/trk/trkseg/trkpt") {
      const lat = coordinate(tag.attributes.lat?.value, 90)
      const lon = coordinate(tag.attributes.lon?.value, 180)
      if (!segment) {
        if (segments.length >= 5000) throw new TrackLimitError()
        segment = []
        segments.push(segment)
      }
      segment.push({ lat, lon, start, end: 0, removedAt: 0 })
      if (++total > 200_000) throw new TrackLimitError()
    }
  })
  parser.on("closetag", () => {
    if (path.length === 4 && path.join("/") === "gpx/trk/trkseg/trkpt")
      segment!.at(-1)!.end = parser.position
    path.pop()
  })
  parser.write(xml).close()
  return { xml, segments, total, minimum: rank(segments, total) }
}

// Chord coordinates keep nearby samples close across the antimeridian.
function vector(p: Point) {
  const lat = (p.lat * Math.PI) / 180,
    lon = (p.lon * Math.PI) / 180
  return {
    x: Math.cos(lat) * Math.cos(lon),
    y: Math.cos(lat) * Math.sin(lon),
    z: Math.sin(lat),
  }
}
type Vector = ReturnType<typeof vector>
function deviation(a: Vector, b: Vector, c: Vector) {
  const x = c.x - a.x,
    y = c.y - a.y,
    z = c.z - a.z
  const u = b.x - a.x,
    v = b.y - a.y,
    w = b.z - a.z
  const length = x * x + y * y + z * z
  const t = length
    ? Math.max(0, Math.min(1, (x * u + y * v + z * w) / length))
    : 0
  return (u - t * x) ** 2 + (v - t * y) ** 2 + (w - t * z) ** 2
}

type Node = {
  point: Point
  v: Vector
  prev?: Node
  next?: Node
  candidate?: Candidate
  protected?: boolean
}
type Candidate = { node: Node; score: number }

// Rank once. Only the neighbors of a removed point need a new score.
function rank(segments: Point[][], remaining: number) {
  const queue = new TinyQueue<Candidate>(
    [],
    (a, b) => a.score - b.score || a.node.point.start - b.node.point.start
  )
  function update(node: Node) {
    if (!node.prev || !node.next || node.protected) return
    node.candidate = {
      node,
      score: deviation(node.prev.v, node.v, node.next.v),
    }
    queue.push(node.candidate)
  }
  for (const segment of segments) {
    const nodes: Node[] = segment.map((point) => ({ point, v: vector(point) }))
    const first = nodes[0]!,
      last = nodes.at(-1)!
    if (
      gpxDistanceBetween(first.point, last.point) < 1e-6 &&
      nodes.length > 2
    ) {
      // Keep the far side and a bend so a loop cannot collapse to the start.
      const farthest = (end: Node) =>
        nodes.reduce((best, n) =>
          deviation(first.v, n.v, end.v) > deviation(first.v, best.v, end.v)
            ? n
            : best
        )
      const far = farthest(first)
      far.protected = true
      farthest(far).protected = true
    }
    for (let i = 1; i < nodes.length - 1; i++) {
      const node = nodes[i]!
      node.prev = nodes[i - 1]!
      node.next = nodes[i + 1]!
      update(node)
    }
  }
  while (queue.length) {
    const item = queue.pop()!
    const node = item.node
    if (node.candidate !== item) continue
    const prev = node.prev!,
      next = node.next!
    node.point.removedAt = remaining--
    prev.next = next
    next.prev = prev
    update(prev)
    update(next)
  }
  return remaining
}

export function preview(track: Track, limit: number) {
  let distance = 0,
    count = 0
  const center = track.segments[0]![0]!.lon
  const lines = track.segments.map((segment) => {
    let lon = center
    let prior: Point | undefined
    const line = []
    for (const p of segment) {
      if (p.removedAt > limit) continue
      if (prior) distance += gpxDistanceBetween(prior, p)
      prior = p
      count++
      lon = p.lon + 360 * Math.round((lon - p.lon) / 360)
      line.push({ lon, lat: p.lat })
    }
    return line
  })
  return { count, distance, features: gpxTrackFeatures(lines) }
}

export function exportGpx(track: Track, limit: number) {
  const parts: string[] = []
  let offset = 0
  for (const segment of track.segments)
    for (const p of segment) {
      if (p.removedAt <= limit) continue
      parts.push(track.xml.slice(offset, p.start))
      offset = p.end
    }
  parts.push(track.xml.slice(offset))
  return parts
    .join("")
    .replace(/^<\?xml\s[^?]*\?>/, '<?xml version="1.0" encoding="UTF-8"?>')
}
