export type OutputUnit = "px" | "rem"
export type Settings = {
  startWidth: string
  endWidth: string
  startSize: string
  endSize: string
  rootSize: string
  unit: OutputUnit
}
type ClampError = "widthError" | "sizeError" | "rootError" | "rangeError"
type Calculation = {
  css: string
  startWidth: number
  endWidth: number
  startSize: number
  endSize: number
}

export const defaultSettings: Settings = {
  startWidth: "320",
  endWidth: "1280",
  startSize: "16",
  endSize: "32",
  rootSize: "16",
  unit: "rem",
}

export function inputNumber(value: string) {
  return value.trim() === "" ? NaN : Number(value)
}

function cssNumber(value: number, pixelsPerUnit: number) {
  const rounded = Number(value.toPrecision(7))
  return String(
    Math.abs(value - rounded) * pixelsPerUnit <= 0.001 ? rounded : value
  )
}

export function calculate(
  settings: Settings
): Calculation | { error: ClampError } {
  const startWidth = inputNumber(settings.startWidth)
  const endWidth = inputNumber(settings.endWidth)
  if (
    !Number.isFinite(startWidth) ||
    !Number.isFinite(endWidth) ||
    startWidth < 0 ||
    endWidth <= startWidth
  )
    return { error: "widthError" }

  const startSize = inputNumber(settings.startSize)
  const endSize = inputNumber(settings.endSize)
  if (
    !Number.isFinite(startSize) ||
    !Number.isFinite(endSize) ||
    startSize < 0 ||
    endSize < 0
  )
    return { error: "sizeError" }

  const { unit } = settings
  const base = unit === "rem" ? inputNumber(settings.rootSize) : 1
  if (!Number.isFinite(base) || base <= 0) return { error: "rootError" }

  const rate = (endSize - startSize) / (endWidth - startWidth)
  const fixed = (startSize - rate * startWidth) / base
  const vw = rate * 100
  const min = Math.min(startSize, endSize) / base
  const max = Math.max(startSize, endSize) / base
  if (![fixed, vw, min, max].every(Number.isFinite))
    return { error: "rangeError" }

  const intercept = `${cssNumber(fixed, base)}${unit}`
  const viewport = `${cssNumber(Math.abs(vw), endWidth / 100)}vw`
  const preferred =
    vw === 0
      ? intercept
      : fixed === 0
        ? viewport
        : `${intercept} ${vw < 0 ? "-" : "+"} ${viewport}`
  const css = `clamp(${cssNumber(min, base)}${unit}, ${preferred}, ${cssNumber(max, base)}${unit})`
  return { css, startWidth, endWidth, startSize, endSize }
}

export function previewAt(
  { startWidth, endWidth, startSize, endSize }: Calculation,
  width: number
) {
  const boundedWidth = Math.max(startWidth, Math.min(endWidth, width))
  const fraction = (boundedWidth - startWidth) / (endWidth - startWidth)
  const size = startSize * (1 - fraction) + endSize * fraction
  return { width: boundedWidth, size }
}
