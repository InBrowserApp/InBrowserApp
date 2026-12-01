import { strFromU8, strToU8, unzipSync, zipSync } from "fflate"
import { coordinateTransform, resolveCrs } from "@workspace/geospatial/crs"
import { writePrj } from "./prj"
import { reprojectShapes, ShapefileError } from "./shapes"

type Bytes = Uint8Array<ArrayBuffer>
type Entry = { name: string; bytes: Bytes }
type Dataset = {
  input: string
  stem: string
  shp: Bytes
  prj?: Bytes
  dbf?: Bytes
  cpg?: Bytes
}
type Invalid = {
  input: string
  error: "invalidFile" | "sourceError" | "conversionError"
}
type Output = { input: string; name: string; data: Bytes }
export type Job = Readonly<{ files: File[]; source: string; target: string }>
export type Result =
  | { error: "targetError" | "batchError" }
  | { items: (Invalid | Output)[]; archive?: Bytes }

const companionType = /\.(?:shp|dbf|cpg|prj)$/i
const ignored = /(^|[\\/])(?:__MACOSX|\._)/

function datasets(entries: Entry[], label?: string): (Dataset | Invalid)[] {
  const exact = new Map<string, Bytes | null>()
  const folded = new Map<string, Bytes | null>()
  const shapeCounts = new Map<string, number>()
  const shapes = entries.filter(({ name }) => /\.shp$/i.test(name))
  if (!shapes.length)
    return [{ input: label ?? entries[0]?.name ?? "", error: "invalidFile" }]

  for (const { name, bytes } of entries) {
    const key = name.replace(/(\.[^.]+)$/, (suffix) => suffix.toLowerCase())
    const lower = key.toLowerCase()
    exact.set(key, exact.has(key) ? null : bytes)
    folded.set(lower, folded.has(lower) ? null : bytes)
  }
  for (const { name } of shapes) {
    const key = name.toLowerCase()
    shapeCounts.set(key, (shapeCounts.get(key) ?? 0) + 1)
  }
  return shapes.map(({ name, bytes }) => {
    const stem = name.slice(0, -4)
    function companion(extension: string) {
      const expected = `${stem}.${extension}`
      const bytes = exact.get(expected)
      if (bytes !== undefined) return bytes
      const match = folded.get(expected.toLowerCase())
      return match !== undefined && shapeCounts.get(name.toLowerCase()) !== 1
        ? null
        : match
    }
    const input =
      label && shapes.length > 1 ? `${label} · ${name}` : (label ?? name)
    const dbf = companion("dbf")
    const prj = companion("prj")
    const cpg = companion("cpg")
    if (
      exact.get(`${stem}.shp`) === null ||
      dbf === null ||
      prj === null ||
      cpg === null
    )
      return { input, error: "invalidFile" }
    return {
      input,
      stem: stem.split(/[\\/]/).at(-1) || "layer",
      shp: bytes,
      dbf,
      prj,
      cpg,
    }
  })
}

async function readInputs(files: File[]) {
  const sources: (Dataset | Invalid)[] = []
  const loose: Entry[] = []
  for (const file of files) {
    try {
      if (/\.(?:zip|shz)$/i.test(file.name)) {
        const bytes = new Uint8Array(await file.arrayBuffer())
        const entries = unzipSync(bytes, {
          filter: ({ name }) => companionType.test(name) && !ignored.test(name),
        })
        sources.push(
          ...datasets(
            Object.entries(entries).map(([name, bytes]) => ({ name, bytes })),
            file.name
          )
        )
      } else if (companionType.test(file.name)) {
        loose.push({
          name: file.name,
          bytes: new Uint8Array(await file.arrayBuffer()),
        })
      } else if (!/\.shx$/i.test(file.name)) {
        sources.push({ input: file.name, error: "invalidFile" })
      }
    } catch {
      sources.push({ input: file.name, error: "invalidFile" })
    }
  }
  if (loose.length) sources.push(...datasets(loose))
  if (!sources.length && files.length)
    return [{ input: files[0]!.name, error: "invalidFile" }] satisfies Invalid[]
  return sources
}

export async function runBatch({
  files,
  source,
  target,
}: Job): Promise<Result> {
  let targetCrs: ReturnType<typeof resolveCrs>
  let prj: Bytes
  try {
    targetCrs = resolveCrs(target)
    prj = strToU8(writePrj(targetCrs))
  } catch {
    return { error: "targetError" }
  }
  const items: (Invalid | Output)[] = []
  const all: Record<string, Bytes> = {}
  const names = new Set<string>()
  const suffix = targetCrs.name.startsWith("EPSG:")
    ? targetCrs.name.toLowerCase().replace(":", "-")
    : "reprojected"

  for (const dataset of await readInputs(files)) {
    if ("error" in dataset) {
      items.push(dataset)
      continue
    }
    const { input } = dataset
    let sourceCrs: ReturnType<typeof resolveCrs>
    try {
      const definition =
        source.trim() ||
        (dataset.prj
          ? strFromU8(dataset.prj)
              .replace(/^\uFEFF/, "")
              .trim()
          : "")
      sourceCrs = resolveCrs(definition)
    } catch {
      items.push({ input, error: "sourceError" })
      continue
    }

    try {
      const { shp, shx } = reprojectShapes(
        dataset.shp,
        coordinateTransform(sourceCrs, targetCrs)
      )
      const base = `${dataset.stem}-${suffix}`
      let name = base
      for (let n = 2; names.has(name.toLowerCase()); n++) name = `${base}-${n}`

      const entries: Record<string, Bytes> = {
        [`${name}.shp`]: shp,
        [`${name}.shx`]: shx,
        [`${name}.prj`]: prj,
      }
      if (dataset.dbf) entries[`${name}.dbf`] = dataset.dbf
      if (dataset.cpg) entries[`${name}.cpg`] = dataset.cpg

      const data = zipSync(entries, { level: 6 })
      names.add(name.toLowerCase())
      Object.assign(all, entries)
      items.push({ input, name: `${name}.zip`, data })
    } catch (error) {
      items.push({
        input,
        error:
          error instanceof ShapefileError ? "invalidFile" : "conversionError",
      })
    }
  }

  if (names.size < 2) return { items }
  try {
    return { items, archive: zipSync(all, { level: 6 }) }
  } catch {
    return { items }
  }
}
