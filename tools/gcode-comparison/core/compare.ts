export const metricKeys = [
  "time",
  "length",
  "mass",
  "volume",
  "layerHeight",
  "firstNozzle",
  "nozzle",
  "firstBed",
  "bed",
  "nozzleTargets",
  "bedTargets",
  "firstSpeed",
  "printSpeed",
  "outerSpeed",
  "innerSpeed",
  "infillSpeed",
] as const

export type MetricKey = (typeof metricKeys)[number]
export type Unit =
  | "second"
  | "meter"
  | "gram"
  | "cm³"
  | "mm"
  | "°C"
  | "mm/s"
  | "%"
export type Measurement = { unit: Unit; values: (number | null)[] }
export type Metadata = Partial<Record<MetricKey, Measurement>>

export function compareGcode(before: Metadata, after: Metadata) {
  return metricKeys.flatMap((key) => {
    const left = before[key]
    const right = after[key]
    if (!left && !right) return []
    if (
      key === "nozzleTargets" &&
      ((before.nozzle && after.nozzle) ||
        (before.firstNozzle && after.firstNozzle))
    )
      return []
    if (
      key === "bedTargets" &&
      ((before.bed && after.bed) || (before.firstBed && after.firstBed))
    )
      return []
    const comparable = left && right && left.unit === right.unit
    const same =
      comparable &&
      left.values.length === right.values.length &&
      left.values.every(
        (value, i) =>
          value === right.values[i] ||
          (value !== null &&
            right.values[i] != null &&
            Math.abs(value - right.values[i]!) < 1e-8)
      )
    const original = left?.values[0]
    const updated = right?.values[0]
    const delta =
      comparable &&
      left.values.length === 1 &&
      right.values.length === 1 &&
      original != null &&
      updated != null
        ? updated - original
        : undefined
    return [{ key, left, right, changed: !same, delta }]
  })
}
