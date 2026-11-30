import type en from "./messages/en.json"

export type Messages = typeof en
export type SourceFormat = "markdown" | "html"

export type Manuscript = {
  source: string
  format: SourceFormat
  title: string
  author: string
  language: string
}
