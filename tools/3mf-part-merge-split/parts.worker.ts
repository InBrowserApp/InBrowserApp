import { zipSync } from "fflate"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { buildParts, readPackage, splitParts } from "./model-package"
import { writePackage } from "./write-package"

export type Operation = "merge" | "split"
type Request = { mode: Operation; files: File[] }
type Output = {
  kind: "ready"
  archive: File
  parts: File[]
}
export type PartResult = Output | { kind: "unsupported" }

function stem(file: File) {
  return (
    file.name
      .replace(/\.3mf$/i, "")
      .replace(/[<>:"/\\|?*\p{Cc}\p{Cs}]/gu, "_")
      .replace(/^[. ]+|[. ]+$/g, "") || "model"
  )
}

function outputName(name: string, suffix: string) {
  return fitDownloadName(name, suffix.length) + suffix
}

async function processParts({ mode, files }: Request): Promise<Output> {
  const name = stem(files[0]!)
  if (mode === "merge") {
    const builds = await Promise.all(
      files.map(async (file) =>
        buildParts(readPackage(await file.arrayBuffer()))
      )
    )
    const output = writePackage(
      builds.flat(),
      outputName(name, "-assembly.3mf"),
      true
    )
    return { kind: "ready", archive: output, parts: [] }
  }

  const items = splitParts(readPackage(await files[0]!.arrayBuffer()))
  const parts = items.map((item, index) =>
    writePackage(
      [item],
      outputName(name, `-part-${String(index + 1).padStart(2, "0")}.3mf`),
      false
    )
  )
  const entries = Object.fromEntries(
    await Promise.all(
      parts.map(async (part) => [
        part.name,
        new Uint8Array(await part.arrayBuffer()),
      ])
    )
  )
  const archive = new File(
    [new Uint8Array(zipSync(entries, { level: 0 }))],
    outputName(name, "-parts.zip"),
    {
      type: "application/zip",
    }
  )
  return { kind: "ready", archive, parts }
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await processParts(data))
  } catch (error) {
    self.postMessage(
      error instanceof Error && error.cause === "extension"
        ? { kind: "unsupported" }
        : null
    )
  }
}
