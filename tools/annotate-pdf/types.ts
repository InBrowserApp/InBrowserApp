import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages
export type MarkTool = "select" | "highlight" | "text" | "draw"
export type MarkSettings = {
  highlightColor: string
  textColor: string
  drawColor: string
  textSize: number
  strokeWidth: number
}
export type MarkState = {
  tool: MarkTool
  canUndo: boolean
  canRedo: boolean
  hasSelection: boolean
  settings: MarkSettings
}
