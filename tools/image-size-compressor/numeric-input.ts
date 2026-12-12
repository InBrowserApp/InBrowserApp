import { normalizeDigits } from "@workspace/ui/lib/file-size-input"

export function pixels(input: string) {
  const value = normalizeDigits(input).replace(/\s*px$/i, "")
  const number = /^\d+$/.test(value) ? Number(value) : 0
  return Number.isSafeInteger(number) && number > 0 ? number : 0
}

export function pastedDimensions(input: string) {
  const pair = /^(\d+)\s*(?:px\s*)?[x×]\s*(\d+)\s*(?:px)?$/i.exec(
    normalizeDigits(input)
  )
  if (!pair) return null
  const width = pixels(pair[1] ?? "")
  const height = pixels(pair[2] ?? "")
  return width > 0 && height > 0 ? { width, height } : null
}
