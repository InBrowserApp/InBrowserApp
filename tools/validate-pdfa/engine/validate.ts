import { VerapdfError, type Validator } from "@typfolio/verapdf-wasm"
import {
  isPdfaProfile,
  maxChecksPerRule,
  type ProfileSelection,
  type Report,
  type ValidationError,
} from "./protocol"

export function validatePdfa(
  validator: Validator,
  bytes: Uint8Array,
  selection: ProfileSelection
): Report {
  const declared = validator.detectFlavours(bytes).filter(isPdfaProfile)
  const flavour = selection === "auto" ? (declared[0] ?? "2b") : selection
  const validation = validator.validate(bytes, { flavour, maxChecksPerRule })
  return { declared, validation: { ...validation, flavour } }
}

export function validationError(error: unknown): ValidationError {
  if (error instanceof VerapdfError && error.code === "VALIDATION") {
    return error.message.includes("org.verapdf.core.EncryptedPdfException:")
      ? "protected"
      : "openError"
  }
  return "engineError"
}
