import { openReader, type ReaderState } from "@workspace/pdf-reader"
import { openEditablePdf } from "@workspace/pdf-reader/editing"
import {
  AnnotationEditorParamsType as Params,
  AnnotationEditorType as Mode,
} from "pdfjs-dist"
import type { MarkSettings, MarkState, MarkTool } from "./types"

const modes: Record<MarkTool, number> = {
  select: Mode.NONE,
  highlight: Mode.HIGHLIGHT,
  text: Mode.FREETEXT,
  draw: Mode.INK,
}
const parameters = new Map<number, keyof MarkSettings>([
  [Params.HIGHLIGHT_COLOR, "highlightColor"],
  [Params.FREETEXT_COLOR, "textColor"],
  [Params.INK_COLOR, "drawColor"],
  [Params.FREETEXT_SIZE, "textSize"],
  [Params.INK_THICKNESS, "strokeWidth"],
])
const parameterTypes = new Map(
  [...parameters].map(([type, setting]) => [setting, type])
)

export type Annotator = Awaited<ReturnType<typeof openAnnotator>>

export async function openAnnotator({
  file,
  container,
  signal,
  beforeMount,
  onView,
  onMarks,
  onSettings,
  onRenderError,
}: {
  file: File
  container: HTMLDivElement
  signal: AbortSignal
  beforeMount: () => void
  onView: (state: Partial<ReaderState>) => void
  onMarks: (state: Partial<Omit<MarkState, "settings">>) => void
  onSettings: (settings: Partial<MarkSettings>) => void
  onRenderError: () => void
}) {
  const pdf = await openEditablePdf(file, signal)
  signal.throwIfAborted()
  if (pdf.isPureXfa) throw new Error("Expected an editable PDF")
  // The native editor measures pointer placement in PDF units. Keep the
  // preview's viewport in those units, including pages with a custom UserUnit.
  // The worker still saves the original page geometry and physical dimensions.
  const getPage = pdf.getPage.bind(pdf)
  pdf.getPage = async (number) => {
    const page = await getPage(number)
    if (page.userUnit !== 1) {
      Object.defineProperty(page, "userUnit", { value: 1 })
    }
    return page
  }
  beforeMount()
  let usedText = false
  const reader = await openReader({
    pdf,
    container,
    signal,
    onChange: onView,
    onError: onRenderError,
    onPassword: () => {
      throw new Error("Expected an unlocked PDF")
    },
    editor: {
      modes: Object.values(modes),
      onChange({ mode, ...state }) {
        const tool = (Object.keys(modes) as MarkTool[]).find(
          (name) => modes[name] === mode
        )
        if (tool === "text") usedText = true
        onMarks(tool ? { ...state, tool } : state)
      },
      onParams(entries) {
        const settings = entries.flatMap(([type, value]) => {
          const key = parameters.get(type)
          if (key && (typeof value === "number" || typeof value === "string"))
            return [[key, value]]
          if (
            type === Params.INK_COLOR_AND_OPACITY &&
            Array.isArray(value) &&
            typeof value[0] === "string"
          )
            return [["drawColor", value[0]]]
          return []
        })
        if (settings.length) onSettings(Object.fromEntries(settings))
      },
    },
  })
  const editor = reader.editor!
  return {
    reader,
    select: (mode: MarkTool, isFromKeyboard: boolean) =>
      editor.setMode(modes[mode], isFromKeyboard),
    set<K extends keyof MarkSettings>(key: K, value: MarkSettings[K]) {
      editor.setParameter(parameterTypes.get(key)!, value)
      onSettings({ [key]: value })
    },
    act: editor.act,
    async save(signal: AbortSignal) {
      editor.commit()
      if (!pdf.annotationStorage.size) return pdf.getData()
      pdf.annotationStorage.resetModifiedIds()
      const edited = pdf.annotationStorage.modifiedIds.ids
      const bytes = await pdf.saveDocument()
      if (!usedText) return bytes
      signal.throwIfAborted()
      const { makeNotesPortable } = await import("./portable-notes")
      return makeNotesPortable(bytes, edited, signal)
    },
  }
}
