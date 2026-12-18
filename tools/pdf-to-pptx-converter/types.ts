import type english from "./messages/en.json"
export type Messages = typeof english
export type { Layout } from "@workspace/picture-slides"
export type Progress = { page: number; total: number } | "saving"
export type Result = { file: Blob; images: string[]; ratio: number }
export const limit = 40 * 1024 * 1024
export class ConversionError extends Error {
  constructor(
    readonly code: "invalid" | "encrypted" | "pageError" | "limit",
    readonly page?: number
  ) {
    super(code)
  }
}
