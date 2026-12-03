import { assetMap, composition, packingList, parseManifest } from "./manifests"
import type { Chunk, Composition } from "./manifests"

export class ManifestError extends Error {
  constructor(readonly code: "assetMapError" | "cplError") {
    super(code)
  }
}

type Finding =
  | {
      code:
        | "fileMissing"
        | "sizeMismatch"
        | "assetUnmapped"
        | "manifestUnreadable"
      reference: string
    }
  | { code: "noPackingList" | "noPlaylist"; reference?: undefined }

export type PackageReport = {
  compositions: Composition[]
  findings: Finding[]
  checked: number
}

export async function readCpl(file: File) {
  const root = parseManifest(await file.text())
  if (root?.localName !== "CompositionPlaylist")
    throw new ManifestError("cplError")
  return composition(root, file.name)
}

function pathCandidates(path: string) {
  try {
    return [decodeURIComponent(path), path]
  } catch {
    return [path]
  }
}

type ResolvedChunk = Chunk & { file?: File }

async function mappedManifest(chunks: ResolvedChunk[]) {
  if (!chunks.length || chunks.some((chunk) => !chunk.file)) return null
  const pieces = chunks.map(({ file, offset, length }) =>
    file!.slice(offset, length === undefined ? undefined : offset + length)
  )
  return parseManifest(await new Blob(pieces).text())
}

function actualSize(chunks: ResolvedChunk[]) {
  if (!chunks.length || chunks.some(({ file }) => !file)) return undefined
  if (chunks.length === 1 && !chunks[0]!.offset) return chunks[0]!.file!.size
  return chunks.reduce(
    (sum, { length, file, offset }) =>
      sum + (length ?? Math.max(0, file!.size - offset)),
    0
  )
}

export async function inspectPackage(files: File[]): Promise<PackageReport> {
  const filesByPath = new Map(
    files.map((file) => [
      file.webkitRelativePath.split("/").slice(1).join("/") || file.name,
      file,
    ])
  )
  const mapFile = [...filesByPath].find(([path]) =>
    /^assetmap(?:\.xml)?$/i.test(path)
  )?.[1]
  const root = mapFile && parseManifest(await mapFile.text())
  if (root?.localName !== "AssetMap") throw new ManifestError("assetMapError")

  const findings: Finding[] = []
  const references = new Set<string>()
  const assets = assetMap(root).map((asset) => {
    if (!asset.chunks.length || asset.chunks.some((chunk) => !chunk.path)) {
      findings.push({ code: "assetUnmapped", reference: asset.id })
    }
    const chunks = asset.chunks.map((chunk) => {
      const path =
        pathCandidates(chunk.path).find((candidate) =>
          filesByPath.has(candidate)
        ) ?? chunk.path
      const file = filesByPath.get(path)
      if (path) {
        references.add(path)
        if (!file) findings.push({ code: "fileMissing", reference: path })
        else if (chunk.offset + (chunk.length ?? 0) > file.size) {
          findings.push({ code: "sizeMismatch", reference: path })
        }
      }
      return { ...chunk, path, file }
    })
    return { ...asset, chunks }
  })
  const mappedIds = new Set(
    assets
      .filter((asset) => asset.chunks.some((chunk) => chunk.path))
      .map(({ id }) => id)
  )
  const expected = new Map<string, { size?: number; xml: boolean }>()
  const compositions: Composition[] = []
  const readPaths = new Set<string>()
  let packingLists = 0

  for (const asset of assets.filter((asset) => asset.packingList)) {
    if (!asset.chunks.length || asset.chunks.some((chunk) => !chunk.file))
      continue
    const doc = await mappedManifest(asset.chunks)
    if (doc?.localName !== "PackingList") {
      findings.push({
        code: "manifestUnreadable",
        reference: asset.chunks[0]!.path,
      })
      continue
    }
    packingLists++
    for (const item of packingList(doc)) {
      if (!mappedIds.has(item.id))
        findings.push({ code: "assetUnmapped", reference: item.id })
      expected.set(item.id, { size: item.size, xml: item.xml })
    }
  }

  for (const asset of assets) {
    const info = expected.get(asset.id)
    const location =
      asset.chunks.length === 1 ? asset.chunks[0]!.path : asset.id
    const size = actualSize(asset.chunks)
    if (info?.size !== undefined && size !== undefined && size !== info.size) {
      findings.push({ code: "sizeMismatch", reference: location })
    }
    if (asset.packingList || !(info?.xml || /\.xml$/i.test(location))) continue
    for (const chunk of asset.chunks) readPaths.add(chunk.path)
    if (asset.chunks.some((chunk) => !chunk.file)) continue
    const doc = await mappedManifest(asset.chunks)
    if (!doc) findings.push({ code: "manifestUnreadable", reference: location })
    else if (doc.localName === "CompositionPlaylist")
      compositions.push(composition(doc, location))
  }
  for (const [path, file] of filesByPath) {
    if (readPaths.has(path) || !/^(?:.*\/)?cpl[^/]*\.xml$/i.test(path)) continue
    try {
      compositions.push(await readCpl(file))
    } catch {
      findings.push({ code: "manifestUnreadable", reference: path })
    }
  }

  for (const item of compositions) {
    for (const id of item.dependencies) {
      if (!mappedIds.has(id))
        findings.push({ code: "assetUnmapped", reference: id })
    }
  }

  if (!packingLists) findings.push({ code: "noPackingList" })
  if (!compositions.length) findings.push({ code: "noPlaylist" })
  const unique = new Map(
    findings.map((finding) => [
      `${finding.code}|${finding.reference ?? ""}`,
      finding,
    ])
  )
  return {
    compositions,
    findings: [...unique.values()],
    checked: references.size,
  }
}
