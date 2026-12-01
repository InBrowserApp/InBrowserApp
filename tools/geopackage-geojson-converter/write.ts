import { geoJSONToWKB } from "@uwdata/wk-geojson"
import {
  projectGeometry,
  sqlIdentifier,
} from "@workspace/geospatial/geopackage"
import {
  featuresOf,
  parseWgs84GeoJson,
  positionsOf,
} from "@workspace/geospatial/geojson"
import type { Feature, Geometry, Position } from "geojson"
import type { Database, SqlValue } from "sql.js"
import { previewLimit, type Conversion } from "./conversion"

const wgs84 =
  'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563]],PRIMEM["Greenwich",0],UNIT["degree",0.0174532925199433],AUTHORITY["EPSG","4326"]]'
const table = "features"
type ColumnType = "INTEGER" | "REAL" | "BOOLEAN" | "TEXT"
type Column = { name: string; type?: ColumnType }

const schema = `
  PRAGMA application_id = 1196444487;
  PRAGMA user_version = 10300;
  CREATE TABLE gpkg_spatial_ref_sys (
    srs_name TEXT NOT NULL, srs_id INTEGER NOT NULL PRIMARY KEY,
    organization TEXT NOT NULL, organization_coordsys_id INTEGER NOT NULL,
    definition TEXT NOT NULL, description TEXT
  );
  CREATE TABLE gpkg_contents (
    table_name TEXT NOT NULL PRIMARY KEY, data_type TEXT NOT NULL, identifier TEXT UNIQUE,
    description TEXT DEFAULT '',
    last_change DATETIME NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    min_x DOUBLE, min_y DOUBLE, max_x DOUBLE, max_y DOUBLE, srs_id INTEGER,
    FOREIGN KEY (srs_id) REFERENCES gpkg_spatial_ref_sys(srs_id)
  );
  CREATE TABLE gpkg_geometry_columns (
    table_name TEXT NOT NULL, column_name TEXT NOT NULL, geometry_type_name TEXT NOT NULL,
    srs_id INTEGER NOT NULL, z TINYINT NOT NULL, m TINYINT NOT NULL,
    PRIMARY KEY (table_name, column_name), UNIQUE (table_name),
    FOREIGN KEY (table_name) REFERENCES gpkg_contents(table_name),
    FOREIGN KEY (srs_id) REFERENCES gpkg_spatial_ref_sys(srs_id)
  );
  INSERT INTO gpkg_spatial_ref_sys VALUES
    ('Undefined Cartesian', -1, 'NONE', -1, 'undefined', 'Undefined Cartesian coordinate reference system'),
    ('Undefined geographic', 0, 'NONE', 0, 'undefined', 'Undefined geographic coordinate reference system');
`

function columnType(value: unknown): ColumnType | undefined {
  if (value == null) return undefined
  if (typeof value === "boolean") return "BOOLEAN"
  if (typeof value !== "number") return "TEXT"
  return Number.isSafeInteger(value) ? "INTEGER" : "REAL"
}

function combineType(
  first?: ColumnType,
  next?: ColumnType
): ColumnType | undefined {
  if (!first || !next || first === next) return first ?? next
  if (
    (first === "INTEGER" && next === "REAL") ||
    (first === "REAL" && next === "INTEGER")
  )
    return "REAL"
  return "TEXT"
}

function layerSchema(features: Feature<Geometry | null>[]) {
  const columns = new Map<string, Column>()
  const allocated = new Set(["fid", "geom", "rowid", "oid", "_rowid_"])
  function allocate(key: string) {
    const base = key.replaceAll("\0", "").trim() || "field"
    let name = base
    for (let suffix = 2; allocated.has(name.toLowerCase()); suffix++)
      name = `${base}_${suffix}`
    allocated.add(name.toLowerCase())
    return name
  }
  let originalId: ColumnType | undefined
  let geometryType: string | undefined
  for (const { id, properties, geometry } of features) {
    if (geometry) {
      const type = geometry.type.toUpperCase()
      geometryType = !geometryType || geometryType === type ? type : "GEOMETRY"
    }
    if (typeof id === "number" || typeof id === "string")
      originalId = combineType(originalId, columnType(id))
    for (const [key, value] of Object.entries(properties ?? {})) {
      const next = columnType(value)
      const column = columns.get(key)
      if (column) column.type = combineType(column.type, next)
      else columns.set(key, { name: allocate(key), type: next })
    }
  }
  return {
    columns,
    idColumn: originalId && { name: allocate("geojson_id"), type: originalId },
    geometryType: geometryType ?? "GEOMETRY",
  }
}

function sqlValue(value: unknown, type?: ColumnType): SqlValue {
  if (value == null || (typeof value === "number" && !Number.isFinite(value)))
    return null
  if (type === "BOOLEAN") return value ? 1 : 0
  if ((type === "INTEGER" || type === "REAL") && typeof value === "number")
    return value
  return typeof value === "string" ? value : JSON.stringify(value)
}

function geometryBytes(geometry: Geometry, empty: boolean, hasZ: boolean) {
  // WKB uses one ordinate layout for a geometry. A NaN stands for a missing Z.
  const layout = hasZ
    ? projectGeometry(geometry, (point) =>
        point.length < 3 ? [...point, Number.NaN] : point
      )
    : geometry
  const wkb = geoJSONToWKB(layout)
  const bytes = new Uint8Array(8 + wkb.length)
  bytes.set([0x47, 0x50, 0, empty ? 0x11 : 0x01])
  new DataView(bytes.buffer).setInt32(4, 4326, true)
  bytes.set(wkb, 8)
  return bytes
}

export function writeGeoPackage(
  db: Database,
  name: string,
  text: string
): Conversion {
  const features = featuresOf(parseWgs84GeoJson(text))
  const { columns, idColumn, geometryType } = layerSchema(features)
  const fields = [...columns.values(), ...(idColumn ? [idColumn] : [])]
  const declared = fields.map(
    ({ name, type }) => `${sqlIdentifier(name)} ${type ?? "TEXT"}`
  )
  db.run(schema)
  db.run(
    "INSERT INTO gpkg_spatial_ref_sys VALUES (?, 4326, 'EPSG', 4326, ?, ?)",
    ["WGS 84", wgs84, "WGS 84 longitude and latitude"]
  )
  db.run(
    `CREATE TABLE ${table} (fid INTEGER PRIMARY KEY, geom ${geometryType}${declared.length ? ", " + declared.join(", ") : ""})`
  )

  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  let hasElevation = false
  const preview: Feature<Geometry>[] = []
  const insert = db.prepare(
    `INSERT INTO ${table} (geom${fields.map(({ name }) => ", " + sqlIdentifier(name)).join("")}) VALUES (${fields.map(() => "?, ").join("")}?)`
  )
  db.run("BEGIN")
  try {
    for (const feature of features) {
      const points: Position[] = feature.geometry
        ? positionsOf(feature.geometry)
        : []
      const hasZ = points.some((point) => point.length > 2)
      hasElevation ||= hasZ
      for (const [x, y] of points) {
        minX = Math.min(minX, x!)
        minY = Math.min(minY, y!)
        maxX = Math.max(maxX, x!)
        maxY = Math.max(maxY, y!)
      }
      if (preview.length < previewLimit && feature.geometry && points.length)
        preview.push({
          type: "Feature",
          geometry: feature.geometry,
          properties: null,
        })
      const values: SqlValue[] = [
        feature.geometry
          ? geometryBytes(feature.geometry, points.length === 0, hasZ)
          : null,
      ]
      for (const [key, { type }] of columns) {
        const properties = feature.properties
        values.push(
          sqlValue(
            properties && Object.hasOwn(properties, key)
              ? properties[key]
              : null,
            type
          )
        )
      }
      if (idColumn) values.push(sqlValue(feature.id, idColumn.type))
      insert.run(values)
    }
    db.run("COMMIT")
  } catch (error) {
    db.run("ROLLBACK")
    throw error
  } finally {
    insert.free()
  }
  const extent = Number.isFinite(minX)
    ? [minX, minY, maxX, maxY]
    : [null, null, null, null]
  db.run(
    "INSERT INTO gpkg_contents (table_name, data_type, identifier, min_x, min_y, max_x, max_y, srs_id) VALUES (?, 'features', ?, ?, ?, ?, ?, 4326)",
    [table, name, ...extent]
  )
  db.run(
    "INSERT INTO gpkg_geometry_columns VALUES (?, 'geom', ?, 4326, ?, 0)",
    [table, geometryType, hasElevation ? 2 : 0]
  )

  return {
    format: "gpkg",
    name,
    output: new Blob([Uint8Array.from(db.export())], {
      type: "application/geopackage+sqlite3",
    }),
    count: features.length,
    preview,
  }
}
