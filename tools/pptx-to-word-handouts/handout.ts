import {
  failure,
  loadPresentation,
  renderSlideImage,
} from "@tool/pptx-to-pdf-converter/presentation"
import { readSpeakerNotes } from "@workspace/pptx-markdown/notes"
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  ImageRun,
  Packer,
  Paragraph,
  TextRun,
} from "docx"

export type Progress =
  | { kind: "opening" | "writing" }
  | { kind: "rendering"; done: number; total: number }
export type Result =
  | { kind: "ready"; file: Blob }
  | {
      kind:
        | "invalid"
        | "protected"
        | "unsupported"
        | "resource"
        | "noSlides"
        | "failed"
    }

type Options = {
  file: File
  includeNotes: boolean
  lang: string
  labels: { slide: string; notes: string }
  signal: AbortSignal
  progress: (value: Progress) => void
}

function fit(
  width: number,
  height: number,
  maxWidth: number,
  maxHeight: number
) {
  const scale = Math.min(maxWidth / width, maxHeight / height)
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  }
}

function noteLines(notes: string | null) {
  if (notes?.trim()) {
    return notes.split(/\r\n|\r|\n/).map((text) => {
      const firstLetter = text.match(/\p{Letter}/u)?.[0]
      return new Paragraph({
        text,
        bidirectional:
          !!firstLetter &&
          /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(firstLetter),
        spacing: { after: 120 },
      })
    })
  }
  const line = { style: BorderStyle.SINGLE, size: 4, color: "C2C9D1", space: 1 }
  return Array.from(
    { length: 5 },
    () =>
      new Paragraph({
        children: [new TextRun("\u00a0")],
        border: { bottom: line, between: line },
        spacing: { after: 180 },
      })
  )
}

export async function createHandout({
  file,
  includeNotes,
  lang,
  labels,
  progress,
  signal,
}: Options): Promise<Result> {
  if (!/\.pptx$/i.test(file.name)) return { kind: "invalid" }
  const pages: Paragraph[] = []
  try {
    const source = await loadPresentation(file, signal)
    let disposed = false
    const dispose = () => {
      if (disposed) return
      disposed = true
      source.destroy()
    }
    signal.addEventListener("abort", dispose, { once: true })
    try {
      signal.throwIfAborted()
      await source.waitUntilLayoutComplete()
      signal.throwIfAborted()
      const slides = Array.from(
        { length: source.slideCount },
        (_, i) => i
      ).filter((i) => !source.isHidden(i))
      if (!slides.length) return { kind: "noSlides" }
      const notes = includeNotes
        ? readSpeakerNotes(new Uint8Array(await file.arrayBuffer()), slides)
        : []
      const render = fit(source.slideWidth, source.slideHeight, 1600, 1600)
      const print = fit(source.slideWidth, source.slideHeight, 600, 480)
      const number = new Intl.NumberFormat(lang)
      const bidirectional = lang === "ar" || lang === "he"
      for (const [index, slide] of slides.entries()) {
        signal.throwIfAborted()
        progress({ kind: "rendering", done: index + 1, total: slides.length })
        const image = await renderSlideImage(
          source,
          slide,
          render.width,
          render.height,
          signal
        )
        const label = labels.slide.replace("{number}", number.format(slide + 1))
        pages.push(
          new Paragraph({
            text: label,
            heading: HeadingLevel.HEADING_1,
            pageBreakBefore: index > 0,
            bidirectional,
            spacing: { after: 180 },
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 240 },
            children: [
              new ImageRun({
                type: "png",
                data: new Uint8Array(await image.arrayBuffer()),
                transformation: print,
                altText: { name: label, title: label, description: label },
              }),
            ],
          }),
          new Paragraph({
            text: labels.notes,
            heading: HeadingLevel.HEADING_2,
            bidirectional,
            spacing: { after: 160 },
          }),
          ...noteLines(notes[index] ?? null)
        )
      }
    } finally {
      signal.removeEventListener("abort", dispose)
      dispose()
    }
  } catch (error) {
    signal.throwIfAborted()
    return { kind: failure(error).code }
  }
  signal.throwIfAborted()
  progress({ kind: "writing" })
  try {
    const document = new Document({
      title: file.name.replace(/\.pptx$/i, ""),
      sections: [
        {
          properties: {
            page: {
              size: { width: 11906, height: 16838 },
              margin: { top: 1000, bottom: 1000, left: 1440, right: 1440 },
            },
          },
          children: pages,
        },
      ],
    })
    const output = await Packer.toBlob(document)
    signal.throwIfAborted()
    return { kind: "ready", file: output }
  } catch {
    signal.throwIfAborted()
    return { kind: "failed" }
  }
}
