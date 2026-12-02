import { readLegacyPresentation } from "@workspace/libreoffice/inspect-ppt"
import { inspect } from "./inspect"
import { ConversionError, failure } from "./errors"

export function preflight(bytes: ArrayBuffer) {
  try {
    const { document, user, pictures } = readLegacyPresentation(bytes)
    return inspect(document, user, pictures)
  } catch (error) {
    if (error instanceof Error && error.message === "protected")
      throw new ConversionError("protected")
    throw failure(error)
  }
}
