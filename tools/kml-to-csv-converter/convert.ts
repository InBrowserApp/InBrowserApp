import { parseXml, xmlChildren } from "@workspace/geospatial/xml"
import { writeCsv } from "@workspace/record-csv"
import { columns, type PointRow, type PointType } from "./columns"
import { KmlLimitError } from "@tool/kml-viewer/document"
export { KmlLimitError, readDocument } from "@tool/kml-viewer/document"

const gx = "http://www.google.com/kml/ext/2.2"
const invalid = () => new Error("Invalid KML coordinates")

function number(raw: string) {
  if (
    !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw) ||
    !Number.isFinite(Number(raw))
  )
    throw invalid()
  return Number(raw)
}

export function readPoints(text: string) {
  const root: Element = parseXml(text, "kml").documentElement
  const ns = root.namespaceURI
  if (
    ns &&
    !/^http:\/\/(?:www\.opengis\.net\/kml\/2\.[23]|earth\.google\.com\/kml\/2\.[012])$/.test(
      ns
    )
  )
    throw invalid()
  const field = (el: Element, key: string) =>
    xmlChildren(el, key)[0]?.textContent?.trim() ?? ""
  const rows: PointRow[] = []
  let chars = 0,
    placemark = 0

  function place(node: Element, folder: string) {
    placemark++
    const name = field(node, "name")
    let part = 0
    function add(
      type: PointType,
      vertex: number,
      tuple: string[],
      ring?: number,
      time?: string
    ) {
      chars += name.length + folder.length + (time?.length ?? 0)
      if (rows.length >= 100000 || chars > 8000000)
        throw new KmlLimitError("Large table")
      if (tuple.length < 2 || tuple.length > 3) throw invalid()
      const longitude = number(tuple[0]!),
        latitude = number(tuple[1]!)
      if (Math.abs(longitude) > 180 || Math.abs(latitude) > 90) throw invalid()
      const altitude = tuple.length === 3 ? number(tuple[2]!) : undefined
      rows.push({
        name,
        folder,
        placemark,
        type,
        latitude,
        longitude,
        altitude,
        time,
        part,
        ring,
        vertex,
      })
    }
    function coords(el: Element, type: PointType, ring?: number) {
      let vertex = 0
      for (const [tuple] of field(el, "coordinates").matchAll(/\S+/g)) {
        add(type, ++vertex, tuple.split(",", 4), ring)
      }
      if (type === "point" && vertex > 1) throw invalid()
    }

    const stack = Array.from(node.children).reverse()
    while (stack.length) {
      const el = stack.pop()!
      if (el.namespaceURI !== ns && el.namespaceURI !== gx) continue
      switch (el.localName) {
        case "MultiGeometry":
        case "MultiTrack":
          for (let c = el.lastElementChild; c; c = c.previousElementSibling)
            stack.push(c)
          break
        case "Point":
        case "LineString":
        case "LinearRing":
          part++
          coords(el, el.localName === "Point" ? "point" : "line")
          break
        case "Polygon": {
          part++
          let hole = 0
          for (const b of el.children) {
            if (
              b.namespaceURI !== ns ||
              !["innerBoundaryIs", "outerBoundaryIs"].includes(b.localName)
            )
              continue
            const inner = b.localName === "innerBoundaryIs"
            for (const ring of xmlChildren(b, "LinearRing"))
              coords(ring, inner ? "inner" : "outer", inner ? ++hole : 0)
          }
          break
        }
        case "Track": {
          part++
          const times = xmlChildren(el, "when", ns)
          const points = xmlChildren(el, "coord")
          if (times.length && times.length !== points.length) throw invalid()
          for (const [index, point] of points.entries()) {
            const tuple = point.textContent?.trim()
            if (tuple)
              add(
                "track",
                index + 1,
                tuple.split(/\s+/, 4),
                undefined,
                times[index]?.textContent?.trim()
              )
          }
        }
      }
    }
  }

  const stack = [{ el: root, folder: "" }]
  while (stack.length) {
    const { el, folder } = stack.pop()!
    if (el.namespaceURI !== ns) continue
    if (el.localName === "Placemark") place(el, folder)
    else if (
      el === root ||
      el.localName === "Document" ||
      el.localName === "Folder"
    ) {
      const name = el.localName === "Folder" ? field(el, "name") : ""
      const path = name && folder ? folder + " / " + name : name || folder
      for (let c = el.lastElementChild; c; c = c.previousElementSibling)
        stack.push({ el: c, folder: path })
    }
  }
  return rows
}

export function pointsToCsv(rows: readonly PointRow[]) {
  return writeCsv(
    columns.map((key) => (key === "altitude" ? "altitude_m" : key)),
    rows.map((row) => columns.map((key) => row[key] ?? "")),
    /^(?:[\t\r\n]|\s*[=+\-@＝＋－＠])/u
  )
}
