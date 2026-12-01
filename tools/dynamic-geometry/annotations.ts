import type { AnnotationValue, Geometry, Shape } from "./core/model"

export const legacyCaptionSize = 13

export function annotationLines(parts: AnnotationValue[], language: string) {
  const format = new Intl.NumberFormat(language, { maximumFractionDigits: 2 })
  return parts
    .map((part) =>
      typeof part === "string" ? part : format.format(part.value) + part.unit
    )
    .join("")
    .split(/\r?\n/)
}

export function resolveAnnotation(
  shape: Shape,
  refs: (Geometry | undefined)[]
): Geometry {
  return {
    type: "annotation",
    position: shape.position!,
    fontSize: legacyCaptionSize / (shape.parameter ?? 35),
    parts: shape.parts!.map((part): AnnotationValue => {
      if (typeof part === "string") return part
      const reference = refs[part]
      return reference?.type === "measure"
        ? { value: reference.value, unit: reference.unit }
        : "—"
    }),
  }
}
