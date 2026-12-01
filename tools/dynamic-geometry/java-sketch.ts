import type { Kind, Shape } from "./core/model"
import type { Page } from "./document"
import { curveKinds, fitPagePoints, lineKinds, pointKinds } from "./legacy-page"

type Definition = { id: number; name: string; values: number[]; format: string }

function definitions(source: string): Definition[] {
  // Index every statement, including objects the editor cannot recreate.
  const statements =
    source.replace(/\{[^}]*\}/g, "").match(/(?:'[^']*'|[^;'])+/g) ?? []
  return statements
    .filter((statement) => statement.trim())
    .map((statement, index) => {
      const match =
        /^\s*([a-z][a-z0-9\s]*)\(([^)]*)\)\s*(?:\[([^\]]*)\])?\s*$/i.exec(
          statement
        )
      return {
        id: index + 1,
        name: match?.[1]?.trim().toLowerCase() ?? "",
        values:
          match?.[2]
            ?.split(",")
            .map((value) => (value.trim() ? Number(value) : NaN)) ?? [],
        format: match?.[3] ?? "",
      }
    })
}

const pointPairs: Record<string, Kind> = {
  segment: "segment",
  line: "line",
  ray: "ray",
  circle: "circle",
  distance: "distance",
  midpoint: "midpoint",
}

function readApplet(source: string) {
  const items = definitions(source)
  const shapes = new Map<number, Shape>()

  for (const item of items) {
    const { id, name, format } = item
    const values =
      name === "angle"
        ? item.values.slice(0, 3)
        : name === "distance"
          ? item.values.slice(0, 2)
          : item.values
    if (!values.every(Number.isFinite)) continue
    const refs = values.map((value) => shapes.get(value))
    const hasKinds = (kinds: Set<Kind>, count: number) =>
      refs.length === count &&
      refs.every((shape) => shape && kinds.has(shape.kind))
    const color =
      /\b(?:color|rgb)\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i.exec(format)
    const channels = color?.slice(1).map(Number)
    const style = channels?.every((channel) => channel <= 255)
      ? {
          color:
            "#" +
            channels
              .map((channel) => channel.toString(16).padStart(2, "0"))
              .join(""),
        }
      : {}
    const add = (kind: Kind, values: number[], fields: Partial<Shape> = {}) =>
      shapes.set(id, { id, kind, refs: values, ...style, ...fields })

    if (name === "point" && values.length === 2) {
      add("point", [], { position: { x: values[0]!, y: values[1]! } })
    } else if (
      name === "point on object" &&
      values.length === 2 &&
      refs[0] &&
      curveKinds.has(refs[0].kind)
    ) {
      add("onCurve", [values[0]!], { parameter: values[1] })
    } else if (Object.hasOwn(pointPairs, name) && hasKinds(pointKinds, 2)) {
      add(pointPairs[name]!, values)
    } else if (
      name === "midpoint" &&
      refs.length === 1 &&
      refs[0]?.kind === "segment"
    ) {
      add("midpoint", refs[0].refs)
    } else if (
      (name === "parallel" || name === "perpendicular") &&
      refs.length === 2
    ) {
      const [a, b] = refs
      if (a && b && pointKinds.has(a.kind) && lineKinds.has(b.kind))
        add(name, values)
      if (a && b && lineKinds.has(a.kind) && pointKinds.has(b.kind))
        add(name, [b.id, a.id])
    } else if (
      /^intersect(?:ion|[12])?$/.test(name) &&
      hasKinds(curveKinds, 2)
    ) {
      add("intersection", values, { parameter: name === "intersect2" ? 1 : 0 })
    } else if (
      name === "polygon" &&
      values.length >= 3 &&
      hasKinds(pointKinds, values.length)
    ) {
      add("polygon", values)
    } else if (
      (name === "angle" || name === "angle bisector") &&
      hasKinds(pointKinds, 3)
    ) {
      add(name === "angle" ? "angle" : "angleBisector", values)
    }
  }

  return {
    shapes: fitPagePoints([...shapes.values()]),
    skipped: items.length - shapes.size,
  }
}

export function readJavaSketch(source: string): {
  pages: Page[]
  skipped: number
} {
  // Parse into inert template content. Uploaded markup never enters the page.
  const html = document.createElement("template")
  html.innerHTML = source
  const pages: Page[] = []
  let skipped = 0
  for (const value of html.content.querySelectorAll("param")) {
    if (value.getAttribute("name")?.toLowerCase() !== "construction") continue
    const sketch = readApplet(value.getAttribute("value") ?? "")
    skipped += sketch.skipped
    if (sketch.shapes.length) pages.push({ name: "", shapes: sketch.shapes })
  }
  if (!pages.length) throw new Error("No supported JavaSketchpad constructions")
  return { pages, skipped }
}
