export type LayerKind =
  | "copper"
  | "solderMask"
  | "silkscreen"
  | "paste"
  | "outline"
  | "drill"
  | "other"

export type Side = "top" | "bottom" | "inner"

export type LayerType = { kind: LayerKind; side?: Side }

const artwork =
  /\.(?:gbr|ger|art|pho|gbl|gbo|gbp|gbs|gml|gko|gm\d+|gpb|gpt|gto|gtp|gts|gtl|g\d+)$/i
const drill = /\.(?:drl|xnc|exc|drd|ncd|tap|xln)$/i
const text = /\.txt$/i

export const accept =
  ".zip,.gbr,.ger,.art,.pho,.gbl,.gbo,.gbp,.gbs,.gml,.gko,.gm1,.gpt,.gpb,.gto,.gtp,.gts,.gtl,.drl,.xnc,.exc,.drd,.ncd,.tap,.xln,.txt"

export function candidateName(name: string) {
  return (
    !/(?:^|\/)(?:__MACOSX\/|\.[^/]*$)/.test(name) &&
    (artwork.test(name) || drill.test(name) || text.test(name))
  )
}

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

export function layerType(name: string, contents: string): LayerType | null {
  const hasGerberHeader = /%FS[^*]*X\d\dY\d\d\*/i.test(contents)
  if (!hasGerberHeader) {
    if (
      /^\s*(?:M48\b|(?:METRIC|INCH)(?=,|\s|$))/im.test(contents) ||
      drill.test(name)
    ) {
      return { kind: "drill" }
    }
    return artwork.test(name) ? { kind: "other" } : null
  }

  const functionAttribute = /(?:%|#@!\s*)TF\.FileFunction,([^*\r\n]+)/i.exec(
    contents
  )
  if (functionAttribute?.[1]) {
    const [kind, ...details] = functionAttribute[1].toLowerCase().split(",")
    const type = x2Kinds[kind ?? ""]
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

  const extension = name.toLowerCase().split(".").at(-1) ?? ""
  const extensionType = extensionTypes[extension]
  if (extensionType) return extensionType
  if (/^g\d+$/.test(extension)) return { kind: "copper", side: "inner" }

  const filename = name.split("/").at(-1)!.toLowerCase()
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
    if (/^\s*(?:R\d+|G93\b)/im.test(data)) return "unsupported" as const
    const hasIntegerPositions = /[XY][+-]?\d+(?![\d.])/i.test(data)
    const hasFormat =
      /;\s*(?:FILE_FORMAT=\d:\d|FORMAT=\{\d:\d)|(?:METRIC|INCH),[^\r\n]*0+\.0+/i.test(
        contents
      )
    // LZ/TZ alone specifies zero handling, not the integer and decimal widths.
    if (hasIntegerPositions && !hasFormat) return "drillFormat" as const
  } else {
    if (!/%FS[^*]*X\d\dY\d\d\*/i.test(contents)) return "badLayer" as const
    // This renderer cannot invert an entire film or transform/block apertures.
    if (
      /%(?:AB|IPNEG|LM[XY]|LR(?!0(?:\.0+)?\*)|LS(?!1(?:\.0+)?\*))/i.test(
        contents
      )
    ) {
      return "unsupported" as const
    }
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
