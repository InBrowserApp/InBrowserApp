import type { ValidationReport } from "@typfolio/verapdf-wasm"

export const profiles = [
  "1a",
  "1b",
  "2a",
  "2b",
  "2u",
  "3a",
  "3b",
  "3u",
  "4",
  "4e",
  "4f",
] as const

export type PdfaProfile = (typeof profiles)[number]
export type ProfileSelection = PdfaProfile | "auto"

export const engineVersion = "1.30.3"
export const maxChecksPerRule = 8

export function profileLabel(profile: PdfaProfile) {
  return `PDF/A-${profile}`
}

export function isPdfaProfile(value: string): value is PdfaProfile {
  return profiles.some((profile) => profile === value)
}

export type Report = {
  declared: PdfaProfile[]
  validation: ValidationReport & { flavour: PdfaProfile }
}

export type ValidationRequest = { file: File; selection: ProfileSelection }
export type ValidationError =
  | "openError"
  | "protected"
  | "incomplete"
  | "engineError"
export type ValidationResponse =
  | { status: "checking" }
  | { status: "done"; report: Report }
  | { status: "failed"; error: ValidationError }
