import type en from "./messages/en.json"

export type Messages = typeof en

export type ConversionErrorCode = "unsupported" | "unreadable" | "unsafePath"

export class ConversionError extends Error {
  constructor(readonly code: ConversionErrorCode) {
    super(code)
  }
}

export type ZipResult = {
  file: Blob
  name: string
  files: number
  skipped: boolean
}
