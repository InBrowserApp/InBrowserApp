import type { Progress } from "./core/convert"
import { failure } from "./core/errors"
import type { Messages } from "./types"

const extension = /\.(hwp|hwpx)$/i

export function isDocument(file: File) {
  return file.size > 0 && extension.test(file.name)
}

export function pdfName(name: string) {
  return name.replace(extension, ".pdf")
}

export function conversionStatus(progress: Progress, m: Messages) {
  return progress.stage === "converting"
    ? m.converting
        .replace("{page}", String(progress.page))
        .replace("{total}", String(progress.total))
    : m[progress.stage]
}

export function conversionError(reason: unknown, m: Messages) {
  const { code, page } = failure(reason)
  return page
    ? m.pageFailure
        .replace("{page}", String(page))
        .replace("{message}", m[code])
    : m[code]
}
