import type messages from "./messages/en.json"

export type Messages = typeof messages

export type PdfEngine = typeof import("pdf-lib")
