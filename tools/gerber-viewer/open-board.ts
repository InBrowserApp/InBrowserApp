import { openZipArchive } from "@workspace/archive/zip"
import rendererSource from "gerber-to-svg/dist/gerber-to-svg.min.js?raw"
import workerSource from "./workers/render.js?raw"
import { candidateName, inputIssue, layerType, millimeterBox } from "./layers"
import type { LayerKind, LayerType, ViewBox } from "./layers"

export type Issue = {
  name: string
  reason: "badArchive" | "badLayer" | "unsupported" | "drillFormat"
}

export type Layer = LayerType & {
  id: number
  name: string
  color: string
  box: ViewBox
  svg: string
}

export type Board = {
  layers: Layer[]
  issues: Issue[]
}

type Candidate = { name: string; contents: string }
type Rendered = {
  svg: string
  viewBox?: number[]
  units: "in" | "mm"
  incomplete: boolean
}

const colors: Record<LayerKind, string> = {
  copper: "#e99c48",
  solderMask: "#45c9a3",
  silkscreen: "#e1e7f0",
  paste: "#cba6f7",
  outline: "#f2db85",
  drill: "#a8d6ff",
  other: "#a5b4fc",
}

const order: LayerKind[] = [
  "copper",
  "solderMask",
  "paste",
  "silkscreen",
  "other",
  "outline",
  "drill",
]

async function unzipLayers(file: File, signal: AbortSignal) {
  const archive = await openZipArchive(file, "archive")
  try {
    const entries = archive.entries.filter(
      ({ kind, path }) => kind === "file" && candidateName(path)
    )
    const size = entries.reduce((bytes, entry) => bytes + entry.size, 0)
    if (size > 128 * 1024 * 1024)
      throw new RangeError("ZIP artwork exceeds 128 MiB")
    const candidates: Candidate[] = []
    for (const { path } of entries) {
      signal.throwIfAborted()
      candidates.push({
        name: path,
        contents: await (await archive.readEntry(path)).text(),
      })
    }
    return candidates
  } finally {
    await archive.dispose()
  }
}

async function readCandidates(
  files: File[],
  issues: Issue[],
  signal: AbortSignal
) {
  const candidates: Candidate[] = []

  for (const file of files) {
    signal.throwIfAborted()
    if (/\.zip$/i.test(file.name)) {
      try {
        candidates.push(...(await unzipLayers(file, signal)))
      } catch {
        issues.push({ name: file.name, reason: "badArchive" })
      }
    } else {
      try {
        candidates.push({ name: file.name, contents: await file.text() })
      } catch {
        issues.push({ name: file.name, reason: "badLayer" })
      }
    }
  }
  return candidates
}

function plotLayers(
  layers: Array<LayerType & Candidate & { color: string }>,
  signal: AbortSignal
) {
  return new Promise<Rendered[]>((resolve, reject) => {
    signal.throwIfAborted()
    // Run the upstream classic browser bundle and our handler in one worker.
    // Only bundled source enters this blob. Manufacturing files are messages.
    const url = URL.createObjectURL(
      new Blob([rendererSource, "\n", workerSource], {
        type: "text/javascript",
      })
    )
    const worker = new Worker(url)
    function stop() {
      worker.terminate()
      URL.revokeObjectURL(url)
      signal.removeEventListener("abort", abort)
    }
    function abort() {
      stop()
      reject(signal.reason)
    }

    signal.addEventListener("abort", abort, { once: true })
    worker.onmessage = ({ data }: MessageEvent<Rendered[]>) => {
      stop()
      resolve(data)
    }
    worker.onerror = (error) => {
      stop()
      reject(error)
    }
    worker.postMessage(
      layers.map(({ contents, color, kind }) => ({
        contents,
        color,
        isDrill: kind === "drill",
        isOutline: kind === "outline",
      }))
    )
  })
}

export async function openBoard(
  files: File[],
  signal: AbortSignal
): Promise<Board> {
  const issues: Issue[] = []
  const candidates = await readCandidates(files, issues, signal)
  signal.throwIfAborted()
  const inputs = candidates.flatMap(({ name, contents }, id) => {
    const type = layerType(name, contents)
    if (!type) return []
    const reason = inputIssue(contents, type.kind)
    if (reason) {
      issues.push({ name, reason })
      return []
    }
    const { kind, side } = type
    const color =
      kind === "copper"
        ? side === "bottom"
          ? "#a08cf2"
          : side === "inner"
            ? "#ec92ac"
            : colors.copper
        : colors[kind]
    return [{ ...type, id, name, color, contents }]
  })
  if (!inputs.length) return { layers: [], issues }

  const renders = await plotLayers(inputs, signal)
  const layers = inputs.flatMap(({ id, kind, side, name, color }, index) => {
    const render = renders[index]
    const box = render?.viewBox && millimeterBox(render.viewBox, render.units)
    if (!render?.svg || !box) {
      issues.push({ name, reason: "badLayer" })
      return []
    }
    if (render.incomplete) issues.push({ name, reason: "unsupported" })
    return [{ id, name, kind, side, color, box, svg: render.svg }]
  })
  layers.sort(
    (a, b) =>
      order.indexOf(a.kind) - order.indexOf(b.kind) ||
      Number(b.side === "bottom") - Number(a.side === "bottom")
  )
  return { layers, issues }
}
