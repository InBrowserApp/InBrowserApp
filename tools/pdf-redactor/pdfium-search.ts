/// <reference types="emscripten" />

import { init, type WrappedPdfiumModule } from "@embedpdf/pdfium"
import wasmUrl from "@embedpdf/pdfium/pdfium.wasm?url&no-inline"
import {
  keywordQueries,
  mergeSpans,
  stripDiscretionaryHyphens,
  textSpans,
  type TextSpan,
} from "./match-text"

type Pdfium = WrappedPdfiumModule
export type PdfBox = {
  left: number
  top: number
  right: number
  bottom: number
}
export type NativeMatch = { page: number; text: string; boxes: PdfBox[] }
export type NativeRequest = {
  bytes: Uint8Array
  pages: number
  input: string
  matchCase: boolean
}
export type NativeReply =
  | { progress: number }
  | { matches: NativeMatch[] }
  | { failed: true }

function allocate(engine: Pdfium, length: number) {
  const pointer = engine.pdfium.wasmExports.malloc(length)
  if (!pointer) throw new Error("PDF search memory unavailable")
  return pointer
}

function characters(engine: Pdfium, textPage: number) {
  const size = Math.max(0, engine.FPDFText_CountChars(textPage))
  return Array.from({ length: size }, (_, index) => {
    const code = engine.FPDFText_GetUnicode(textPage, index)
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ""
  })
}

function nativeSpans(
  engine: Pdfium,
  textPage: number,
  queries: string[],
  matchCase: boolean,
  needle: number,
  capacity: number
) {
  const found: TextSpan[] = []
  // FPDF_CONSECUTIVE includes occurrences that overlap the previous result.
  const flags = 4 | (matchCase ? 1 : 0)
  for (const query of queries) {
    engine.pdfium.stringToUTF16(query, needle, capacity)
    const search = engine.FPDFText_FindStart(textPage, needle, flags, 0)
    if (!search) continue
    try {
      while (engine.FPDFText_FindNext(search)) {
        const start = engine.FPDFText_GetSchResultIndex(search)
        const count = engine.FPDFText_GetSchCount(search)
        if (start >= 0 && count > 0) found.push({ start, end: start + count })
      }
    } finally {
      engine.FPDFText_FindClose(search)
    }
  }
  return found
}

function fallbackSpans(
  glyphs: string[],
  queries: string[],
  matchCase: boolean
) {
  const offsets: number[] = []
  for (const [index, glyph] of glyphs.entries()) {
    for (let unit = 0; unit < glyph.length; unit++) offsets.push(index)
  }
  return textSpans(glyphs.join(""), queries, matchCase).map(
    ({ start, end, label }) => ({
      start: offsets[start]!,
      end: offsets[end - 1]! + 1,
      label,
    })
  )
}

function rectangles(
  engine: Pdfium,
  page: number,
  span: TextSpan,
  glyphs: string[],
  pointer: number
) {
  const boxes: PdfBox[] = []
  const { getValue } = engine.pdfium
  for (let index = span.start; index < span.end; index++) {
    if (!glyphs[index]?.trim()) continue
    let box: PdfBox | undefined
    if (
      engine.FPDFText_GetCharBox(
        page,
        index,
        pointer,
        pointer + 8,
        pointer + 16,
        pointer + 24
      )
    ) {
      box = {
        left: getValue(pointer, "double"),
        right: getValue(pointer + 8, "double"),
        bottom: getValue(pointer + 16, "double"),
        top: getValue(pointer + 24, "double"),
      }
    }
    // Ink bounds can collapse for non-embedded glyphs such as standard CJK fonts.
    // Include the font's advance cell as well as any ink that overhangs it.
    if (engine.FPDFText_GetLooseCharBox(page, index, pointer)) {
      const cell = {
        left: getValue(pointer, "float"),
        top: getValue(pointer + 4, "float"),
        right: getValue(pointer + 8, "float"),
        bottom: getValue(pointer + 12, "float"),
      }
      if (cell.right > cell.left && cell.top > cell.bottom) {
        box = box
          ? {
              left: Math.min(box.left, cell.left),
              top: Math.max(box.top, cell.top),
              right: Math.max(box.right, cell.right),
              bottom: Math.min(box.bottom, cell.bottom),
            }
          : cell
      }
    }
    if (box) boxes.push(box)
  }
  return boxes
}

export async function findNative(
  { bytes, pages, input, matchCase }: NativeRequest,
  progress: (page: number) => void
) {
  const queries = keywordQueries(input, matchCase)
  if (!queries.length) return []
  const response = await fetch(wasmUrl)
  if (!response.ok) throw new Error("PDF search engine unavailable")
  const engine = await init({ wasmBinary: await response.arrayBuffer() })
  engine.PDFiumExt_Init()
  const { free } = engine.pdfium.wasmExports
  let memory = 0
  let needle = 0
  let scratch = 0
  let document = 0
  try {
    memory = allocate(engine, bytes.length)
    engine.pdfium.HEAPU8.set(bytes, memory)
    document = engine.FPDF_LoadMemDocument(memory, bytes.length, "")
    if (!document || engine.FPDF_GetPageCount(document) !== pages) {
      throw new Error("Could not read the PDF for keyword search")
    }
    const capacity =
      (queries.reduce((longest, query) => Math.max(longest, query.length), 0) +
        1) *
      2
    needle = allocate(engine, capacity)
    scratch = allocate(engine, 32)
    const matches: NativeMatch[] = []
    for (let index = 0; index < pages; index++) {
      progress(index + 1)
      const page = engine.FPDF_LoadPage(document, index)
      if (!page) throw new Error("Could not read a PDF page")
      let textPage = 0
      try {
        textPage = engine.FPDFText_LoadPage(page)
        if (!textPage) throw new Error("Could not read PDF text")
        const glyphs = characters(engine, textPage)
        const spans = mergeSpans([
          ...nativeSpans(
            engine,
            textPage,
            queries,
            matchCase,
            needle,
            capacity
          ),
          ...fallbackSpans(glyphs, queries, matchCase),
        ])
        for (const span of spans) {
          const boxes = rectangles(engine, textPage, span, glyphs, scratch)
          if (!boxes.length) continue
          const text =
            span.label ??
            stripDiscretionaryHyphens(
              glyphs.slice(span.start, span.end).join("")
            )
              .replace(/\s+/gu, " ")
              .trim()
          matches.push({ page: index + 1, text, boxes })
        }
      } finally {
        if (textPage) engine.FPDFText_ClosePage(textPage)
        engine.FPDF_ClosePage(page)
      }
    }
    return matches
  } finally {
    if (document) engine.FPDF_CloseDocument(document)
    for (const pointer of [scratch, needle, memory]) if (pointer) free(pointer)
  }
}
