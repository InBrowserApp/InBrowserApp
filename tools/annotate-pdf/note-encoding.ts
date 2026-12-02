import {
  beginMarkedContent,
  beginText,
  endMarkedContent,
  endText,
  PDFHexString,
  PDFName,
  setCharacterSqueeze,
  setFillingRgbColor,
  setFontAndSize,
  setTextMatrix,
  setTextRenderingMode,
  showText,
  TextRenderingMode,
} from "pdf-lib"
import type { PDFContext, PDFRef } from "pdf-lib"

function byteHex(value: number) {
  return value.toString(16).padStart(2, "0")
}

function utf16Hex(value: string) {
  return value
    .split("")
    .map((unit) => unit.charCodeAt(0).toString(16).padStart(4, "0"))
    .join("")
}

function glyphlessFont(context: PDFContext, characters: string[]) {
  const glyph = context.register(context.flateStream("500 0 d0"))
  const names = characters.map((_, index) => `g${index + 1}`)
  const mappings = characters.map(
    (character, index) => `<${byteHex(index + 1)}> <${utf16Hex(character)}>`
  )
  const blocks = []
  for (let index = 0; index < mappings.length; index += 100) {
    const entries = mappings.slice(index, index + 100)
    blocks.push(
      `${entries.length} beginbfchar\n${entries.join("\n")}\nendbfchar`
    )
  }
  const cmap = context.register(
    context.flateStream(
      [
        "/CIDInit /ProcSet findresource begin",
        "12 dict begin begincmap",
        "/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def",
        "/CMapName /NoteText def /CMapType 2 def",
        "1 begincodespacerange <01> <ff> endcodespacerange",
        ...blocks,
        "endcmap CMapName currentdict /CMap defineresource pop end end",
      ].join("\n")
    )
  )
  return context.register(
    context.obj({
      Type: "Font",
      Subtype: "Type3",
      FontBBox: [0, 0, 500, 1000],
      FontMatrix: [0.001, 0, 0, 0.001, 0, 0],
      CharProcs: Object.fromEntries(names.map((name) => [name, glyph])),
      Encoding: {
        Type: "Encoding",
        Differences: [1, ...names.map(PDFName.of)],
      },
      FirstChar: 1,
      LastChar: names.length,
      Widths: names.map(() => 500),
      Resources: {},
      ToUnicode: cmap,
    })
  )
}

export function noteText(
  context: PDFContext,
  value: string,
  width: number,
  height: number,
  rotation: number,
  size: number,
  color: [number, number, number]
) {
  const lines = value.split(/\r\n?|\n/).map((line) => [...(line || " ")])
  const characters = [...new Set(lines.flat())]
  const fonts: Record<string, PDFRef> = {}
  const encoding = new Map<string, { name: PDFName; byte: string }>()
  for (let offset = 0; offset < characters.length; offset += 255) {
    const group = characters.slice(offset, offset + 255)
    const name = `Note${offset / 255}`
    fonts[name] = glyphlessFont(context, group)
    group.forEach((character, index) =>
      encoding.set(character, {
        name: PDFName.of(name),
        byte: byteHex(index + 1),
      })
    )
  }

  const turned = rotation % 180 !== 0
  const lineWidth = turned ? height : width
  const lineHeight = turned ? width : height
  const spacing = Math.min(size * 1.35, lineHeight / lines.length)
  const widest = Math.max(1, ...lines.map((line) => line.length))
  const squeeze = Math.min(100, (200 * lineWidth) / (widest * size))
  const operators = [
    beginText(),
    setTextRenderingMode(TextRenderingMode.Invisible),
    setFillingRgbColor(...color),
    setCharacterSqueeze(squeeze),
  ]
  for (const [index, line] of lines.entries()) {
    const baseline = lineHeight - (index + 0.8) * spacing
    const matrix: [number, number, number, number, number, number] =
      rotation === 90
        ? [0, 1, -1, 0, width - baseline, 0]
        : rotation === 180
          ? [-1, 0, 0, -1, width, height - baseline]
          : rotation === 270
            ? [0, -1, 1, 0, baseline, height]
            : [1, 0, 0, 1, 0, baseline]
    operators.push(setTextMatrix(...matrix))
    let font: PDFName | undefined
    for (const character of line) {
      const { name, byte } = encoding.get(character)!
      if (font !== name) {
        operators.push(setFontAndSize(name, size))
        font = name
      }
      // Separate glyphs retain the logical order when PDF readers extract a
      // mixed-direction note for editing. The image supplies its appearance.
      operators.push(
        beginMarkedContent(PDFName.of("Span")),
        showText(PDFHexString.of(byte)),
        endMarkedContent()
      )
    }
  }
  operators.push(endText())
  return { fonts, operators }
}
