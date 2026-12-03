import { height, width, type Part, type Point } from "./scene"

const epsilon = 0.00001
const maxSegments = 32

type Ray = { origin: Point; direction: Point }
type Segment = { from: Point; to: Point }
type Guide = Segment & { kind: "normal" | "extension" }
type Reflection = {
  point: Point
  normal: Point
  incident: Point
  reflected: Point
  angle: number
}
type Trace = { paths: Segment[]; guides: Guide[]; reflections: Reflection[] }

export function direction(angle: number): Point {
  const radians = (angle * Math.PI) / 180
  return { x: Math.cos(radians), y: -Math.sin(radians) }
}

export function at(point: Point, vector: Point, distance: number): Point {
  return { x: point.x + vector.x * distance, y: point.y + vector.y * distance }
}

const dot = (a: Point, b: Point) => a.x * b.x + a.y * b.y
const tangent = (axis: Point) => ({ x: -axis.y, y: axis.x })

function raysFrom(item: Part): Ray[] {
  const axis = direction(item.angle)
  switch (item.kind) {
    case "ray":
      return [{ origin: item, direction: axis }]
    case "beam":
      return Array.from({ length: 5 }, (_, i) => ({
        origin: at(item, tangent(axis), ((i - 2) * item.size) / 4),
        direction: axis,
      }))
    case "point":
      return Array.from({ length: 9 }, (_, i) => ({
        origin: item,
        direction: direction(item.angle + (i - 4) * 13),
      }))
    default:
      return []
  }
}

function edgeDistance({ origin, direction: ray }: Ray) {
  const x = ray.x > 0 ? width : 0
  const y = ray.y > 0 ? height : 0
  return Math.min(
    Math.abs(ray.x) < epsilon ? Infinity : (x - origin.x) / ray.x,
    Math.abs(ray.y) < epsilon ? Infinity : (y - origin.y) / ray.y
  )
}

function surface(item: Part) {
  const normal = direction(item.angle)
  return { item, normal, tangent: tangent(normal) }
}

function firstHit(
  ray: Ray,
  optics: ReturnType<typeof surface>[],
  edge: number
) {
  let closest = edge
  let hit
  for (const { item, normal, tangent: along } of optics) {
    const projection = dot(ray.direction, normal)
    if (Math.abs(projection) < epsilon) continue
    const offset = { x: item.x - ray.origin.x, y: item.y - ray.origin.y }
    const distance = dot(offset, normal) / projection
    if (distance <= epsilon || distance >= closest) continue
    const point = at(ray.origin, ray.direction, distance)
    const heightOnOptic = dot(
      { x: point.x - item.x, y: point.y - item.y },
      along
    )
    if (Math.abs(heightOnOptic) > item.size / 2 + epsilon) continue
    closest = distance
    hit = { item, normal, along, projection, point, heightOnOptic }
  }
  return hit
}

function traceRay(
  ray: Ray,
  optics: ReturnType<typeof surface>[],
  { paths, guides, reflections }: Trace,
  labelAngles: boolean
) {
  for (let segment = 0; segment < maxSegments; segment++) {
    const edge = edgeDistance(ray)
    if (edge <= epsilon) break
    const hit = firstHit(ray, optics, edge)
    if (!hit) {
      paths.push({ from: ray.origin, to: at(ray.origin, ray.direction, edge) })
      break
    }

    const { item, normal, along, projection, point, heightOnOptic } = hit
    paths.push({ from: ray.origin, to: point })
    if (item.kind === "screen") break

    if (item.kind === "mirror") {
      guides.push({
        from: at(point, normal, -64),
        to: at(point, normal, 64),
        kind: "normal",
      })
      const reflected = at(ray.direction, normal, -2 * projection)
      if (labelAngles) {
        reflections.push({
          point,
          normal: {
            x: -Math.sign(projection) * normal.x,
            y: -Math.sign(projection) * normal.y,
          },
          incident: { x: -ray.direction.x, y: -ray.direction.y },
          reflected,
          angle: (Math.acos(Math.min(1, Math.abs(projection))) * 180) / Math.PI,
        })
      }
      ray = { origin: point, direction: reflected }
      continue
    }

    // The thin-lens rule changes the ray's transverse slope by -height / f.
    // Use the facing optical axis so the same lens works in both directions.
    const axialComponent = Math.abs(projection)
    const signedFocalLength =
      item.kind === "diverging" ? -item.focalLength : item.focalLength
    const outgoing = at(
      ray.direction,
      along,
      (-axialComponent * heightOnOptic) / signedFocalLength
    )
    const length = Math.hypot(outgoing.x, outgoing.y)
    const forwarded = { x: outgoing.x / length, y: outgoing.y / length }
    if (item.kind === "diverging") {
      guides.push({
        from: point,
        to: at(point, outgoing, -item.focalLength / axialComponent),
        kind: "extension",
      })
    }
    ray = { origin: point, direction: forwarded }
  }
}

export function traceScene(scene: Part[]) {
  const trace: Trace = { paths: [], guides: [], reflections: [] }
  const optics = scene
    .filter(
      (item) =>
        item.kind === "mirror" ||
        item.kind === "screen" ||
        item.kind === "converging" ||
        item.kind === "diverging"
    )
    .map(surface)
  for (const item of scene) {
    for (const ray of raysFrom(item))
      traceRay(ray, optics, trace, item.kind === "ray")
  }
  return trace
}
