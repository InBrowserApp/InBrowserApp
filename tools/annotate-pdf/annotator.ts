import { openReader, type ReaderState } from "@workspace/pdf-reader"
import {
  AnnotationEditorParamsType as Params,
  AnnotationEditorType as Mode,
} from "pdfjs-dist"
import type { PDFDocumentProxy } from "pdfjs-dist"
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
  onView,
  onMarks,
  onSettings,
  onRenderError,
}: {
  file: File
  container: HTMLDivElement
  signal: AbortSignal
  onView: (state: Partial<ReaderState>) => void
  onMarks: (state: Partial<Omit<MarkState, "settings">>) => void
  onSettings: (settings: Partial<MarkSettings>) => void
  onRenderError: () => void
}) {
  let pdf!: PDFDocumentProxy
  let usedText = false
  const reader = await openReader({
    file,
    container,
    signal,
    onChange: onView,
    onError: onRenderError,
    onPassword: () => {
      throw new Error("Expected an unlocked PDF")
    },
    editor: {
      async prepare(document) {
        if (document.isPureXfa || (await document.getPermissions()) !== null) {
          throw new Error("Expected an editable PDF")
        }
        pdf = document
      },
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
