const child = (element: Element, name: string) =>
  Array.from(element.children).find((node) => node.localName === name)

const children = (element: Element | undefined, name: string) =>
  Array.from(element?.children ?? []).filter((node) => node.localName === name)

const value = (element: Element, name: string) =>
  child(element, name)?.textContent?.trim() ?? ""

const assetId = (element: Element) => value(element, "Id").toLowerCase()

function integer(element: Element, name: string) {
  const text = value(element, name)
  const number = Number(text)
  return /^\d+$/.test(text) && Number.isSafeInteger(number) ? number : undefined
}

export function parseManifest(xml: string) {
  const root = new DOMParser().parseFromString(
    xml,
    "application/xml"
  ).documentElement
  return root.localName === "parsererror" ? null : root
}

export type Chunk = { path: string; offset: number; length?: number }

function relativePath(path: string) {
  const clean = path.replace(/\\/g, "/").replace(/^\.\//, "")
  if (
    !clean ||
    clean.split("/").some((part) => !part || part === ".." || part === ".")
  ) {
    return ""
  }
  return clean
}

export function assetMap(root: Element) {
  return children(child(root, "AssetList"), "Asset").map((element) => ({
    id: assetId(element),
    packingList:
      value(element, "PackingList") === "true" ||
      value(element, "PackingList") === "1",
    chunks: children(child(element, "ChunkList"), "Chunk").map((chunk) => ({
      path: relativePath(value(chunk, "Path")),
      offset: integer(chunk, "Offset") ?? 0,
      length: integer(chunk, "Length"),
    })),
  }))
}

export function packingList(root: Element) {
  return children(child(root, "AssetList"), "Asset").map((asset) => ({
    id: assetId(asset),
    size: integer(asset, "Size"),
    xml: /xml/i.test(value(asset, "Type")),
  }))
}

function seconds(asset: Element | undefined) {
  if (!asset) return undefined
  const rate = /^(\d+)\s+(\d+)$/.exec(value(asset, "EditRate"))
  if (!rate) return undefined
  const numerator = Number(rate[1])
  const denominator = Number(rate[2])
  if (!numerator || !denominator) return undefined
  const intrinsic = integer(asset, "IntrinsicDuration")
  const offset = integer(asset, "EntryPoint") ?? 0
  const duration =
    integer(asset, "Duration") ??
    (intrinsic === undefined ? undefined : intrinsic - offset)
  return duration !== undefined && duration >= 0
    ? (duration * denominator) / numerator
    : undefined
}

const embedded = new Set(["MainMarkers", "CompositionMetadataAsset"])

export function composition(root: Element, source: string) {
  const reels = children(child(root, "ReelList"), "Reel")
  const language = new Set<string>()
  const dependencies = new Set<string>()
  const times = reels.map((reel) => {
    const assets = Array.from(child(reel, "AssetList")?.children ?? [])
    for (const asset of assets) {
      const type = asset.localName
      if (type === "MainSound") {
        const declared = value(asset, "Language")
        if (declared) language.add(declared)
      }
      if (type === "CompositionMetadataAsset") {
        const descriptors = child(asset, "MCASubDescriptors")
        for (const spoken of Array.from(
          descriptors?.getElementsByTagNameNS("*", "RFC5646SpokenLanguage") ??
            []
        )) {
          const declared = spoken.textContent?.trim()
          if (declared) language.add(declared)
        }
      }
      const id = assetId(asset)
      if (id && !embedded.has(type) && child(asset, "EditRate"))
        dependencies.add(id)
    }
    return seconds(
      assets.find(
        (asset) =>
          asset.localName === "MainPicture" ||
          asset.localName === "MainStereoscopicPicture"
      ) ?? assets.find((asset) => asset.localName === "MainSound")
    )
  })

  return {
    source,
    id: assetId(root),
    title: value(root, "ContentTitleText") || value(root, "AnnotationText"),
    standard: root.namespaceURI?.includes("smpte-ra.org")
      ? "SMPTE"
      : root.namespaceURI?.includes("digicine.com")
        ? "Interop"
        : "",
    reels: reels.length,
    runtime:
      times.length && times.every((time) => time !== undefined)
        ? times.reduce((total, time) => total + time, 0)
        : undefined,
    languages: [...language],
    dependencies: [...dependencies],
  }
}

export type Composition = ReturnType<typeof composition>
