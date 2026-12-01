import {
  decodeGeometry,
  projectGeometry,
  projector,
  sqlIdentifier,
  type Entry,
} from "@workspace/geospatial/geopackage"
import {
  orientPolygonGeometry,
  positionsOf,
} from "@workspace/geospatial/geojson"
import type { Feature, Geometry } from "geojson"
import type { Database, SqlValue, Statement } from "sql.js"
import {
  GeoPackageConversionError,
  previewLimit,
  type Conversion,
} from "./conversion"

type ExactStatement = Omit<Statement, "get"> & {
  get(params: undefined, options: { useBigInt: true }): (SqlValue | bigint)[]
}

function base64(bytes: Uint8Array) {
  let binary = ""
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000))
  }
  return btoa(binary)
}

function jsonValue(value: SqlValue | bigint, boolean: boolean) {
  if (value instanceof Uint8Array) return base64(value)
  if (value === null) return null
  if (boolean && (typeof value === "number" || typeof value === "bigint"))
    return Boolean(value)
  if (typeof value !== "bigint") return value
  const number = Number(value)
  return Number.isSafeInteger(number) ? number : value.toString()
}

export function readLayer(db: Database, entry: Entry): Conversion {
  const columns =
    db.exec("SELECT name, type, pk FROM pragma_table_info(?)", [entry.name])[0]
      ?.values ?? []
  const booleans = new Set(
    columns
      .filter((row) => String(row[1]).toUpperCase() === "BOOLEAN")
      .map((row) => row[0])
  )
  const primaryKey = columns.filter((row) => Number(row[2]) > 0)
  const identifier = primaryKey.length === 1 ? primaryKey[0]?.[0] : undefined
  const project = projector(entry.projections ?? [])
  const statement = db.prepare(
    `SELECT * FROM ${sqlIdentifier(entry.name)}`
  ) as ExactStatement
  try {
    const names = statement.getColumnNames()
    const geometryColumn =
      entry.type === "features" ? names.indexOf(entry.geometryColumn ?? "") : -1
    if (entry.type === "features" && geometryColumn < 0)
      throw new GeoPackageConversionError("geometry")
    const attributes = names.flatMap((name, index) =>
      index === geometryColumn ? [] : [{ name, index }]
    )
    const chunks = ['{"type":"FeatureCollection","features":[']
    const preview: Feature<Geometry>[] = []
    let count = 0

    while (statement.step()) {
      const row = statement.get(undefined, { useBigInt: true })
      const binary = row[geometryColumn]
      let geometry: Geometry | null = null
      if (binary != null) {
        if (!(binary instanceof Uint8Array))
          throw new GeoPackageConversionError("geometry")
        geometry = decodeGeometry(binary)
        if (!geometry) throw new GeoPackageConversionError("geometry")
        try {
          geometry = projectGeometry(geometry, (position) => {
            if (!project) throw new GeoPackageConversionError("projection")
            return project(position)
          })
        } catch {
          throw new GeoPackageConversionError("projection")
        }
      }

      const properties = Object.fromEntries(
        attributes.map(({ name, index }) => [
          name,
          jsonValue(row[index]!, booleans.has(name)),
        ])
      )
      const id =
        typeof identifier === "string" ? properties[identifier] : undefined
      const feature: Feature<Geometry | null> = {
        type: "Feature",
        ...(typeof id === "string" || typeof id === "number" ? { id } : {}),
        geometry: orientPolygonGeometry(geometry),
        properties,
      }
      if (
        preview.length < previewLimit &&
        feature.geometry &&
        positionsOf(feature.geometry).length
      )
        preview.push({
          type: "Feature",
          geometry: feature.geometry,
          properties: null,
        })
      chunks.push((count ? "," : "") + JSON.stringify(feature))
      count++
    }
    chunks.push("]}\n")
    return {
      format: "geojson",
      name: entry.name,
      output: new Blob(chunks, { type: "application/geo+json" }),
      preview,
      count,
    }
  } finally {
    statement.free()
  }
}
