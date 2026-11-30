import type { Conversion } from "./core/convert"
import type en from "./messages/en.json"

export type Messages = typeof en

export type Result = Extract<Conversion, { state: "converted" }> & {
  file: Blob | null
}
