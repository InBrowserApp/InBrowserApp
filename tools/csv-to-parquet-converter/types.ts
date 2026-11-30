import type messages from "./messages/en.json"

export type Messages = typeof messages
export type Kind = "text" | "integer" | "number" | "boolean" | "date"
export type Options = { delimiter: string; header: boolean }

export type Column = {
  name: string
  examples: string[]
  suggested: Kind
  choices: Kind[]
}

export type Preview = { columns: Column[]; rows: number }
export type Request =
  | { type: "read"; file: File; options: Options }
  | { type: "write"; kinds: Kind[] }
export type Response =
  | { type: "preview"; preview: Preview }
  | { type: "written"; buffer: ArrayBuffer }
  | { type: "error"; error: "readError" | "writeError" }
