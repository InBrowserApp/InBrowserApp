import type { PDFPageProxy } from "pdfjs-dist"
import type messages from "./messages/en.json"

export type Messages = typeof messages
export type PageView = ReturnType<PDFPageProxy["getViewport"]>

export type SignatureImage = {
  url: string
  aspect: number
}

export type Box = { x: number; y: number; width: number; height: number }

export type Placement = {
  id: number
  page: number
  view: PageView
  image: SignatureImage
  box: Box
}
