export type LayerKind =
  | "copper"
  | "solderMask"
  | "silkscreen"
  | "paste"
  | "outline"
  | "drill"
  | "other"

type Side = "top" | "bottom" | "inner"

export type LayerType = { kind: LayerKind; side?: Side }

const x2Kinds: Record<string, LayerKind> = {
  copper: "copper",
  soldermask: "solderMask",
  legend: "silkscreen",
  paste: "paste",
  profile: "outline",
}

const extensionTypes: Record<string, LayerType> = {
  gtl: { kind: "copper", side: "top" },
  gbl: { kind: "copper", side: "bottom" },
  gts: { kind: "solderMask", side: "top" },
  gbs: { kind: "solderMask", side: "bottom" },
  gto: { kind: "silkscreen", side: "top" },
  gbo: { kind: "silkscreen", side: "bottom" },
  gtp: { kind: "paste", side: "top" },
  gbp: { kind: "paste", side: "bottom" },
  gpt: { kind: "paste", side: "top" },
  gpb: { kind: "paste", side: "bottom" },
  gko: { kind: "outline" },
  gml: { kind: "outline" },
}

const artworkExtensions = new Set([
  "gbr",
  "ger",
  "art",
  "pho",
  ...Object.keys(extensionTypes),
])
const drillExtensions = new Set([
  "drl",
  "xnc",
  "exc",
  "drd",
  "ncd",
  "tap",
  "xln",
])
const numberedArtwork = /^gm?\d+$/
const gerberHeader = /%FS[^*]*X\d\dY\d\d\*/i

function extensionOf(name: string) {
  return /\.([^./]+)$/.exec(name.toLowerCase())?.[1] ?? ""
}

export function candidateName(name: string) {
  if (/(?:^|\/)(?:__MACOSX\/|\.[^/]*$)/.test(name)) return false
  const extension = extensionOf(name)
  return (
    artworkExtensions.has(extension) ||
    numberedArtwork.test(extension) ||
    drillExtensions.has(extension) ||
    extension === "txt"
  )
}

export function layerType(name: string, contents: string): LayerType | null {
  const extension = extensionOf(name)
  const hasGerberHeader = gerberHeader.test(contents)
  if (!hasGerberHeader) {
    if (
      /^\s*(?:M48\b|(?:METRIC|INCH)(?=,|\s|$))/im.test(contents) ||
      drillExtensions.has(extension)
    ) {
      return { kind: "drill" }
    }
    return artworkExtensions.has(extension) || numberedArtwork.test(extension)
      ? { kind: "other" }
      : null
  }

  const functionAttribute = /(?:%|#@!\s*)TF\.FileFunction,([^*\r\n]+)/i.exec(
    contents
  )
  if (functionAttribute?.[1]) {
    const [kind, ...details] = functionAttribute[1].toLowerCase().split(",")
    const type =
      kind && Object.hasOwn(x2Kinds, kind) ? x2Kinds[kind] : undefined
    if (type) {
      const side = details.includes("top")
        ? "top"
        : details.some((detail) => detail === "bot" || detail === "bottom")
          ? "bottom"
          : details.some((detail) => detail === "inr" || detail === "inner")
            ? "inner"
            : undefined
      return { kind: type, side }
    }
  }

  if (Object.hasOwn(extensionTypes, extension))
    return extensionTypes[extension]!
  if (/^g\d+$/.test(extension)) return { kind: "copper", side: "inner" }

  const filename = name.split("/").at(-1)!.toLowerCase()
  const kicadLayer =
    /(?:^|[_. -])(f|b|in\d+)[_.-](cu|mask|silks?|silkscreen|paste)\.[^.]+$/.exec(
      filename
    )
  if (kicadLayer) {
    const [, sideName, layerName] = kicadLayer
    const side =
      sideName === "f" ? "top" : sideName === "b" ? "bottom" : "inner"
    const kind =
      layerName === "cu"
        ? "copper"
        : layerName === "mask"
          ? "solderMask"
          : layerName === "paste"
            ? "paste"
            : "silkscreen"
    return { kind, side }
  }
  const side: Side | undefined = /(?:^|[_. -])(?:f|top)[_. -]/.test(filename)
    ? "top"
    : /(?:^|[_. -])(?:b|bot|bottom)[_. -]/.test(filename)
      ? "bottom"
      : /(?:^|[_. -])(?:in\d+|inner)[_. -]/.test(filename)
        ? "inner"
        : undefined
  if (
    /(?:edge[_. -]?cuts|outline|profile|dimension|board[_. -]?edge)/.test(
      filename
    )
  )
    return { kind: "outline" }
  if (/(mask|stop)/.test(filename)) return { kind: "solderMask", side }
  if (/(silk|legend|overlay)/.test(filename))
    return { kind: "silkscreen", side }
  if (/paste/.test(filename)) return { kind: "paste", side }
  if (/(?:copper|[_. -]cu\.)/.test(filename)) return { kind: "copper", side }
  return { kind: "other", side }
}

export function inputIssue(contents: string, kind: LayerKind) {
  if (kind === "drill") {
    const data = contents.replace(/^\s*;.*$/gm, "")
    // Drill hits and G85 slots work in the renderer. Its modal routing and
    // incremental coordinates may instead move or extend the wrong feature.
    if (/^[ \t]*(?:R\d+|G(?:0[0-3]|9[13])(?!\d)|M1[56](?!\d))/im.test(data)) {
      return "unsupported" as const
    }
    const hasIntegerPositions = /[XY][+-]?\d*[1-9]\d*(?![\d.])/i.test(data)
    const hasFormat =
      /;\s*(?:FILE_FORMAT=\d:\d|FORMAT=\{(?:\d:\d|[^}\r\n]*\bdecimal\b))|(?:METRIC|INCH),[^\r\n]*0+\.0+/i.test(
        contents
      )
    // LZ/TZ alone specifies zero handling, not the integer and decimal widths.
    if (hasIntegerPositions && !hasFormat) return "drillFormat" as const
  } else {
    // This renderer cannot invert an entire film or transform/block apertures.
    if (
      /%(?:AB|IPNEG|FS[LT]?I|LM[XY]|LR(?!0(?:\.0+)?\*)|LS(?!1(?:\.0+)?\*))/i.test(
        contents
      ) ||
      /(?:^|\*)\s*G91\*/i.test(contents)
    ) {
      return "unsupported" as const
    }
    if (!gerberHeader.test(contents) || !/M02\*\s*$/i.test(contents))
      return "badLayer" as const
  }
  return null
}

export type ViewBox = [number, number, number, number]

export function millimeterBox(
  values: number[],
  units: "in" | "mm"
): ViewBox | null {
  const [left, top, width, height] = values
  if (
    ![left, top, width, height].every(Number.isFinite) ||
    !(width! > 0 && height! > 0)
  )
    return null
  const factor = (units === "in" ? 25.4 : 1) / 1000
  // The renderer flips Y inside each image. Place that flipped image using
  // its original maximum Y so layers with different bounds share one origin.
  return [
    left! * factor,
    -(top! + height!) * factor,
    width! * factor,
    height! * factor,
  ]
}

export function combinedBox(boxes: ViewBox[]): ViewBox {
  const x = Math.min(...boxes.map(([left]) => left))
  const y = Math.min(...boxes.map(([, top]) => top))
  return [
    x,
    y,
    Math.max(...boxes.map(([left, , width]) => left + width)) - x,
    Math.max(...boxes.map(([, top, , height]) => top + height)) - y,
  ]
}
