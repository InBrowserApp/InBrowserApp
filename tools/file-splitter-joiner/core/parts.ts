export const SIZE_UNITS = { B: 1, KiB: 1024, MiB: 1024 ** 2, GiB: 1024 ** 3 }
export type SizeUnit = keyof typeof SIZE_UNITS

export function parsePartSize(value: string, unit: SizeUnit): number | null {
  const bytes = Math.floor(Number(value) * SIZE_UNITS[unit])
  return Number.isSafeInteger(bytes) && bytes > 0 ? bytes : null
}

export type SplitPlan = Readonly<{
  file: File
  name: string
  count: number
  size: number
}>

const encoder = new TextEncoder()
const decoder = new TextDecoder("utf-8", { ignoreBOM: true })

function partBaseName(name: string, count: number) {
  const flatName = name.replace(/[/\\]/g, "_")
  const digits = Math.max(3, String(count).length)
  const maxBytes = 255 - ".part-of-".length - digits * 2
  if (encoder.encode(flatName).length <= maxBytes) return flatName

  const dot = flatName.lastIndexOf(".")
  const suffix = dot > 0 ? flatName.slice(dot) : ""
  const suffixBytes = encoder.encode(suffix).length
  const extension = suffixBytes <= 32 ? suffix : ""
  const prefix = new Uint8Array(maxBytes - (extension ? suffixBytes : 0))
  const { written } = encoder.encodeInto(flatName, prefix)
  const stem = decoder.decode(prefix.subarray(0, written)).replace(/[. ]+$/, "")
  return (stem || "_") + extension
}

export function planSplit(file: File, size: number): SplitPlan {
  const count = Math.max(1, Math.ceil(file.size / size))
  return {
    file,
    name: partBaseName(file.name, count),
    count,
    size,
  }
}

export function partInfo(plan: SplitPlan, index: number) {
  const count = String(plan.count).padStart(3, "0")
  const number = String(index + 1).padStart(count.length, "0")
  const start = index * plan.size
  const end = Math.min(start + plan.size, plan.file.size)
  return { name: `${plan.name}.part${number}-of-${count}`, start, end }
}

export function makePart(plan: SplitPlan, index: number) {
  const { name, start, end } = partInfo(plan, index)
  return new File([plan.file.slice(start, end)], name, {
    type: "application/octet-stream",
    lastModified: plan.file.lastModified,
  })
}

function parsePart(name: string) {
  const match = /^([^/\\]+)\.(?:part(\d{3,})-of-(\d{3,})|(\d{3,}))$/i.exec(name)
  if (!match) return
  const index = Number(match[2] ?? match[4])
  const total = match[3] === undefined ? null : Number(match[3])
  if (!Number.isSafeInteger(index) || index < 1) return
  if (total !== null && (!Number.isSafeInteger(total) || total < index)) return
  return { name: match[1]!, index, total }
}

type JoinPlan =
  | { kind: "invalidPart" | "mixedParts" }
  | { kind: "duplicatePart" | "missingPart"; index: number }
  | { kind: "inconsistentPartSize" }
  | {
      kind: "ready"
      name: string
      files: File[]
      size: number
      totalKnown: boolean
    }

export function planJoin(files: readonly File[]): JoinPlan | undefined {
  const first = files[0]
  if (!first) return
  const selected = parsePart(first.name)
  if (!selected) return { kind: "invalidPart" }

  const byIndex = new Map<number, File>()
  let size = 0
  for (const file of files) {
    const part = parsePart(file.name)
    if (!part) return { kind: "invalidPart" }
    if (part.name !== selected.name || part.total !== selected.total)
      return { kind: "mixedParts" }
    if (byIndex.has(part.index))
      return { kind: "duplicatePart", index: part.index }
    byIndex.set(part.index, file)
    size += file.size
  }

  const ordered: File[] = []
  const expected = selected.total ?? files.length
  for (let index = 1; index <= expected; index++) {
    const file = byIndex.get(index)
    if (!file) return { kind: "missingPart", index }
    ordered.push(file)
  }
  if (selected.total !== null && ordered.length > 1) {
    const fullSize = ordered[0]!.size
    const lastSize = ordered.at(-1)!.size
    if (
      lastSize === 0 ||
      lastSize > fullSize ||
      ordered.some(
        (file, index) => index < ordered.length - 1 && file.size !== fullSize
      )
    )
      return { kind: "inconsistentPartSize" }
  }
  return {
    kind: "ready",
    name: selected.name,
    files: ordered,
    size,
    totalKnown: selected.total !== null,
  }
}
