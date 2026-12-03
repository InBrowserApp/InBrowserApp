import { unzip, strFromU8 } from "fflate"
import rendererUrl from "gerber-to-svg/dist/gerber-to-svg.min.js?url&no-inline"
import workerUrl from "./workers/render.js?url&no-inline"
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
  id: number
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

function unzipLayers(bytes: Uint8Array) {
  return new Promise<Candidate[]>((resolve, reject) => {
    // Avoid expanding unrelated ZIP entries and cap the browser memory required
    // for the selected layer data before inflating any of those entries.
    let size = 0
    unzip(
      bytes,
      {
        filter: ({ name, originalSize }) => {
          if (!candidateName(name)) return false
          size += originalSize
          if (size > 128 * 1024 * 1024)
            throw new RangeError("ZIP artwork exceeds 128 MiB")
          return true
        },
      },
      (error, extracted) => {
        if (error) reject(error)
        else
          resolve(
            Object.entries(extracted).map(([name, data]) => ({
              name,
              contents: strFromU8(data),
            }))
          )
      }
    )
  })
}

async function readCandidates(files: File[], issues: Issue[]) {
  const candidates: Candidate[] = []

  for (const file of files) {
    if (/\.zip$/i.test(file.name)) {
      try {
        candidates.push(
          ...(await unzipLayers(new Uint8Array(await file.arrayBuffer())))
        )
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
  layers: Array<LayerType & Candidate & { id: number; color: string }>,
  signal: AbortSignal
) {
  return new Promise<Rendered[]>((resolve, reject) => {
    signal.throwIfAborted()
    const worker = new Worker(workerUrl)
    const results: Rendered[] = []
    function stop() {
      worker.terminate()
      signal.removeEventListener("abort", abort)
    }
    function abort() {
      stop()
      reject(signal.reason)
    }

    signal.addEventListener("abort", abort, { once: true })
    worker.onmessage = ({ data }: MessageEvent<Rendered | null>) => {
      if (data) results.push(data)
      else {
        stop()
        resolve(results)
      }
    }
    worker.onerror = (error) => {
      stop()
      reject(error)
    }
    worker.postMessage({
      rendererUrl: new URL(rendererUrl, location.href).href,
      layers: layers.map(({ id, contents, color, kind }) => ({
        id,
        contents,
        color,
        isDrill: kind === "drill",
        isOutline: kind === "outline",
      })),
    })
  })
}

export async function openBoard(
  files: File[],
  signal: AbortSignal
): Promise<Board> {
  const issues: Issue[] = []
  const candidates = await readCandidates(files, issues)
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
  const byId = new Map(renders.map((render) => [render.id, render]))
  const layers = inputs.flatMap(({ id, kind, side, name, color }) => {
    const render = byId.get(id)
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
