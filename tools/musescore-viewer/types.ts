import type en from "./messages/en.json"

export type Messages = typeof en
export type Part = { id: number; title: string }
export type ScoreInfo = { instruments: string[]; parts: Part[] }
export type ScorePage = { svg: string; pages: number }

export type Request =
  | { type: "open"; file: File }
  | { type: "page"; id: number; part: number; page: number }

export type Reply =
  | { type: "opened"; info: ScoreInfo; preview: ScorePage }
  | { type: "invalid" }
  | {
      type: "page"
      id: number
      preview: ScorePage | "pageError" | "partUnavailable"
    }
