export const mmPerInch = 25.4
const comparisonTolerance = 0.01
const roundingTolerance = 1e-7

export class EncryptedPrintPdfError extends Error {}

export const boxNames = ["MediaBox", "CropBox", "BleedBox", "TrimBox"] as const
export const sides = ["top", "right", "bottom", "left"] as const

type BoxName = (typeof boxNames)[number]

export type Rectangle = {
  x: number
  y: number
  width: number
  height: number
}

export type PageBox = Rectangle & { defined: boolean }

export type PageMeasurement = {
  number: number
  boxes: Record<BoxName, PageBox>
  bleed: Record<(typeof sides)[number], number>
}

export type CheckedPage = PageMeasurement | { number: number; boxes: null }
export type Finding =
  | "differentSize"
  | "invalidBox"
  | "missingBleed"
  | "missingTrim"
  | "outsideBleed"
  | "outsideMedia"
  | "shortBleed"

export function getMargins(inner: Rectangle, outer: Rectangle) {
  return {
    top: inner.y - outer.y,
    right: outer.x + outer.width - (inner.x + inner.width),
    bottom: outer.y + outer.height - (inner.y + inner.height),
    left: inner.x - outer.x,
  }
}

export function isBelowBleed(bleed: number, minimum: number) {
  return bleed + roundingTolerance < minimum
}

export function pageFindings(
  page: CheckedPage,
  reference: Rectangle | undefined,
  minimum: number
): Finding[] {
  if (!page.boxes) return ["invalidBox"]

  const { MediaBox, TrimBox, BleedBox } = page.boxes
  const findings: Finding[] = []
  if (!TrimBox.defined) findings.push("missingTrim")
  if (!BleedBox.defined) findings.push("missingBleed")
  if (
    reference &&
    (Math.abs(TrimBox.width - reference.width) > comparisonTolerance ||
      Math.abs(TrimBox.height - reference.height) > comparisonTolerance)
  ) {
    findings.push("differentSize")
  }
  const outsideMedia = [TrimBox, BleedBox].some((box) =>
    Object.values(getMargins(box, MediaBox)).some(
      (margin) => margin < -comparisonTolerance
    )
  )
  if (outsideMedia) findings.push("outsideMedia")
  if (TrimBox.defined && BleedBox.defined) {
    const minimumSide = Math.min(...Object.values(page.bleed))
    if (minimumSide < -comparisonTolerance) findings.push("outsideBleed")
    else if (isBelowBleed(minimumSide, minimum)) {
      findings.push("shortBleed")
    }
  }
  return findings
}
