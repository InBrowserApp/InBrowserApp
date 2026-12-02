import type { PDFDocumentProxy } from "pdfjs-dist"
import type messages from "./messages/en.json"

export type Messages = typeof messages
export type Fingerprint = {
  key: string
  terms: ReadonlySet<string>
  ink: Uint8Array
  blank: boolean
}
export type PagePair = {
  original: number | undefined
  revised: number | undefined
  status: "same" | "changed" | "added" | "removed"
}

export type Session = {
  original: PDFDocumentProxy
  revised: PDFDocumentProxy
  pairs: PagePair[]
}
