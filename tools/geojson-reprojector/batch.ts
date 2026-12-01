import { strToU8, zipSync } from "fflate"
import { resolveCrs } from "@workspace/geospatial/crs"
import { projectFile, type ProjectedFile } from "./projection"

export type Job = Readonly<{ files: File[]; source: string; target: string }>
type BatchFile =
  | Exclude<ProjectedFile, { text: string }>
  | { input: string; name: string; data: string }
export type Result =
  | { error: "targetError" | "batchError" }
  | { items: BatchFile[]; archive?: Uint8Array<ArrayBuffer> }

export async function runBatch({
  files,
  source,
  target,
}: Job): Promise<Result> {
  let projection: ReturnType<typeof resolveCrs>
  try {
    projection = resolveCrs(target)
  } catch {
    return { error: "targetError" }
  }

  const items: BatchFile[] = []
  const names = new Set<string>()
  for (const file of files) {
    try {
      const result = projectFile(
        file.name,
        await file.text(),
        source,
        projection
      )
      if ("name" in result) {
        const stem = result.name.slice(0, -".geojson".length)
        let name = result.name
        for (let suffix = 2; names.has(name.toLowerCase()); suffix++) {
          name = `${stem}-${suffix}.geojson`
        }
        names.add(name.toLowerCase())
        items.push({ input: result.input, name, data: result.text })
      } else {
        items.push(result)
      }
    } catch {
      items.push({ input: file.name, error: "invalidFile" })
    }
  }

  if (files.length < 2) return { items }
  const entries = items.flatMap((item) =>
    "data" in item ? [[item.name, strToU8(item.data)] as const] : []
  )
  if (!entries.length) return { items }
  try {
    return {
      items,
      archive: zipSync(Object.fromEntries(entries), { level: 6 }),
    }
  } catch {
    return { items }
  }
}
