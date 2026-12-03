export type EditableFormat =
  | { format: "doc"; output: "docx" }
  | { format: "ppt"; output: "pptx" }
  | { format: "odt"; output: "docx" }
  | { format: "docx"; output: "odt" }
  | { format: "rtf"; output: "docx" }
export type Progress = "engineLoading" | "converting"
export type Failure =
  | "invalid"
  | "unsupported"
  | "protected"
  | "resource"
  | "engineUnavailable"

export type ConversionFormat = EditableFormat | { format: "odp"; output: "pdf" }
export type Request = ConversionFormat & { input: ArrayBuffer }
export type Reply =
  | { type: "progress"; stage: Progress }
  | { type: "result"; bytes: ArrayBuffer }
  | { type: "error"; code: Failure }

export function failureCode(error: unknown): Failure {
  const message = error instanceof Error ? error.message : String(error)
  if (
    message === "protected" ||
    message === "unsupported" ||
    message === "resource"
  )
    return message
  return /memory|allocat|array buffer|array length|out of bounds/i.test(message)
    ? "resource"
    : "invalid"
}
