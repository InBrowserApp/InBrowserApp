import { prepareArtwork } from "@workspace/svg-pdf/svg"
import { SVGLoader } from "three/addons/loaders/SVGLoader.js"
import { svgViewport } from "./viewport"
import type { Curve, Vector2 } from "three"
import type { Vertex } from "./viewport"

type Outline = { vertices: Vertex[]; closed: boolean }
export type Drawing = {
  outlines: Outline[]
  bounds: { minX: number; minY: number; maxX: number; maxY: number }
  skipped: boolean
}

const shapes = new Set([
  "path",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polygon",
  "polyline",
])
const definitions = new Set(["defs", "title", "desc", "metadata", "style"])
const xAttributes = ["x", "x1", "x2", "cx", "rx", "width"]
const yAttributes = ["y", "y1", "y2", "cy", "ry", "height"]

function convertPercentages(node: SVGElement, keys: string[], span: number) {
  for (const key of keys) {
    const value = node.getAttribute(key)?.trim()
    if (value?.endsWith("%")) {
      node.setAttribute(key, String((Number.parseFloat(value) * span) / 100))
    }
  }
}

function prepareOutlines(root: SVGSVGElement, spanX: number, spanY: number) {
  let skipped = false

  function visit(node: SVGElement, inheritedVisibility = "visible") {
    const kind = node.localName
    const property = (name: string) =>
      node.style.getPropertyValue(name) || node.getAttribute(name)
    const visibility = property("visibility") || inheritedVisibility

    if (
      definitions.has(kind) ||
      property("display") === "none" ||
      Number.parseFloat(property("opacity") ?? "") === 0
    ) {
      if (node === root) node.replaceChildren()
      else node.remove()
      return
    }

    const hasEffect = ["clip-path", "mask"].some((name) => {
      const value = property(name)
      return value && value !== "none"
    })
    if (hasEffect || (!shapes.has(kind) && kind !== "g" && node !== root)) {
      skipped = true
      node.replaceChildren()
      if (node !== root) node.remove()
      return
    }

    if (shapes.has(kind)) {
      if (visibility === "hidden" || visibility === "collapse") {
        node.remove()
        return
      }
      convertPercentages(node, xAttributes, spanX)
      convertPercentages(node, yAttributes, spanY)
      convertPercentages(node, ["r"], Math.hypot(spanX, spanY) / Math.SQRT2)
      const required =
        kind === "rect"
          ? ["width", "height"]
          : kind === "circle"
            ? ["r"]
            : kind === "ellipse"
              ? ["rx", "ry"]
              : []
      if (
        required.some(
          (key) => !(Number.parseFloat(node.getAttribute(key) ?? "") > 0)
        )
      ) {
        node.remove()
        return
      }
      if (kind === "polygon" || kind === "polyline") {
        const points = node
          .getAttribute("points")
          ?.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)
        if (!points || points.length < 4 || points.length % 2) {
          node.remove()
          return
        }
        node.setAttribute("points", points.join(" "))
      }
    }

    node.removeAttribute("style")
    node.removeAttribute("class")
    for (const child of Array.from(node.children)) {
      if (child.namespaceURI === root.namespaceURI)
        visit(child as SVGElement, visibility)
      else child.remove()
    }
  }

  visit(root)
  return skipped
}

function distanceToSegment(point: Vertex, a: Vertex, b: Vertex) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const length = dx * dx + dy * dy
  const projection = length
    ? ((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) / length
    : 0
  const t = Math.max(0, Math.min(1, projection))
  return Math.hypot(point[0] - a[0] - t * dx, point[1] - a[1] - t * dy)
}

function appendCurve(
  vertices: Vertex[],
  curve: Curve<Vector2>,
  toCad: (x: number, y: number) => Vertex
) {
  function at(t: number) {
    const { x, y } = curve.getPoint(t)
    const point = toCad(x, y)
    if (!point.every(Number.isFinite))
      throw new Error("Invalid SVG coordinates")
    return point
  }

  function subdivide(
    t0: number,
    a: Vertex,
    t1: number,
    b: Vertex,
    depth: number
  ) {
    // Measure flatness after transforms in physical millimeters.
    const delta = t1 - t0
    const tm = t0 + delta / 2
    const midpoint = at(tm)
    const deviation = Math.max(
      distanceToSegment(at(t0 + delta / 4), a, b),
      distanceToSegment(midpoint, a, b),
      distanceToSegment(at(t1 - delta / 4), a, b)
    )
    if (deviation <= 0.05 || depth === 14) {
      vertices.push(b)
      return
    }
    subdivide(t0, a, tm, midpoint, depth + 1)
    subdivide(tm, midpoint, t1, b, depth + 1)
  }

  const start = at(0)
  const end = at(1)
  if (!vertices.length) vertices.push(start)
  if (curve.type === "LineCurve") vertices.push(end)
  else subdivide(0, start, 1, end, 0)
}

function coincides(a: Vertex, b: Vertex) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.000001
}

export function readDrawing(source: string): Drawing | undefined {
  const artwork = prepareArtwork(source)
  const { spanX, spanY, toCad } = svgViewport(artwork)
  const skipped = prepareOutlines(artwork.root, spanX, spanY)
  const loader = new SVGLoader()
  loader.defaultDPI = 96
  const { paths } = loader.parse(
    new XMLSerializer().serializeToString(artwork.root)
  )
  const bounds = {
    minX: Infinity,
    minY: Infinity,
    maxX: -Infinity,
    maxY: -Infinity,
  }
  const outlines: Outline[] = []

  for (const path of paths) {
    const kind = (path.userData as { node: SVGElement }).node.localName
    for (const subpath of path.subPaths) {
      const vertices: Vertex[] = []
      for (const curve of subpath.curves) appendCurve(vertices, curve, toCad)
      const distinct = vertices.filter(
        (vertex, index) =>
          index === 0 || !coincides(vertex, vertices[index - 1]!)
      )
      const closed =
        subpath.autoClose ||
        kind === "rect" ||
        kind === "circle" ||
        kind === "ellipse"
      if (
        closed &&
        distinct.length > 1 &&
        coincides(distinct[0]!, distinct.at(-1)!)
      ) {
        distinct.pop()
      }
      if (distinct.length < (closed ? 3 : 2)) continue
      for (const [x, y] of distinct) {
        bounds.minX = Math.min(bounds.minX, x)
        bounds.minY = Math.min(bounds.minY, y)
        bounds.maxX = Math.max(bounds.maxX, x)
        bounds.maxY = Math.max(bounds.maxY, y)
      }
      outlines.push({ vertices: distinct, closed })
    }
  }

  return outlines.length ? { outlines, bounds, skipped } : undefined
}
