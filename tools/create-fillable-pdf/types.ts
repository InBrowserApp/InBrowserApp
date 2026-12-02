import type { PDFPageProxy } from "pdfjs-dist"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages
export type FieldKind = "text" | "checkbox" | "dropdown" | "radio"
export type Box = { left: number; top: number; width: number; height: number }
export type Point = { left: number; top: number }
export type PageSize = { width: number; height: number }
export type PageView = ReturnType<PDFPageProxy["getViewport"]>
export type Widget = { id: number; page: number; box: Box; value: string }
export type DraftField = {
  id: number
  kind: FieldKind
  name: string
  label: string
  required: boolean
  multiline: boolean
  choices: string
  widgets: Widget[]
}
export type Selection = { field: number; widget: number }
