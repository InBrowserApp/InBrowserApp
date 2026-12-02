import type { PDFPageProxy } from "pdfjs-dist"
import type messages from "./messages/en.json"

export type Messages = typeof messages
export type PageView = ReturnType<PDFPageProxy["getViewport"]>

export type Area = { x: number; y: number; width: number; height: number }
export type TextBox = {
  text: string
  left: number
  right: number
  y: number
  height: number
  rtl?: boolean
}
export type Grid = { columns: number[]; rows: number[] }
