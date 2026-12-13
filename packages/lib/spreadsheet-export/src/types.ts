export type Format = "csv" | "tsv" | "json" | "markdown"
export type ValueMode = "formatted" | "raw"
export type Options = {
  sheet: number
  range: string
  format: Format
  values: ValueMode
  firstRowHeader: boolean
}
export type Sheet = { name: string; hidden: boolean; range: string }
export type Source = { file: File; names?: string[]; format?: "numbers" }
export type Output = {
  text: string
  filename: string
  mime: string
  rows: number
  columns: number
  missingCached: number
  empty: boolean
}
export type CsvArchive = { blob: Blob; filename: string; missingCached: number }
export type Session = {
  sheets: Sheet[]
  export: (options: Options, signal: AbortSignal) => Promise<Output>
  exportAllCsv: (signal: AbortSignal) => Promise<CsvArchive>
}
export type Failure =
  | "invalid"
  | "protected"
  | "resource"
  | "engineUnavailable"
  | "invalidRange"
export type Request =
  | { type: "open"; source: Source }
  | { type: "export"; id: number; options: Options }
  | { type: "archive"; id: number }
  | { type: "cancel"; id: number }
export type Response =
  | { type: "open"; sheets: Sheet[] }
  | { type: "export"; id: number; output: Output }
  | { type: "archive"; id: number; output: CsvArchive }
  | { type: "error"; id?: number; error: Failure }
