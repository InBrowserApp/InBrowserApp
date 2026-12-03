import {
  DataType,
  DateUnit,
  IntervalUnit,
  TimeUnit,
  UnionMode,
  Vector,
} from "apache-arrow"
import type { Data } from "apache-arrow"

const timestampUnits = {
  [TimeUnit.SECOND]: 0,
  [TimeUnit.MILLISECOND]: 3,
  [TimeUnit.MICROSECOND]: 6,
  [TimeUnit.NANOSECOND]: 9,
}

function timestamp(raw: bigint, unit: TimeUnit, timezone?: string | null) {
  const places = timestampUnits[unit]
  const perSecond = 10n ** BigInt(places)
  const fraction = ((raw % perSecond) + perSecond) % perSecond
  const seconds = (raw - fraction) / perSecond
  const date = new Date(Number(seconds) * 1000)
  if (!Number.isFinite(date.getTime())) return String(raw)
  const base = date.toISOString().slice(0, -5)
  return (
    base +
    (places ? "." + fraction.toString().padStart(places, "0") : "") +
    (timezone ? "Z" : "")
  )
}

function decimal(digits: string, scale: number) {
  if (digits === "0" && scale <= 0) return "0"
  if (Math.abs(scale) > 100) return `${digits}e${-scale}`
  if (scale <= 0) return digits + "0".repeat(-scale)
  const negative = digits.startsWith("-")
  const abs = (negative ? digits.slice(1) : digits).padStart(scale + 1, "0")
  return (negative ? "-" : "") + abs.slice(0, -scale) + "." + abs.slice(-scale)
}

function dictionaryValue(vector: Vector, index: number, nested: boolean) {
  for (const data of vector.data) {
    if (index < data.length) return formatCell(data, index, nested)
    index -= data.length
  }
  return null
}

function listValues(data: Data, begin: number, end: number) {
  const values = []
  for (let index = begin; index < end; index++)
    values.push(formatCell(data, index, true) ?? "null")
  return `[${values.join(", ")}]`
}

export function formatCell(
  data: Data,
  index: number,
  nested = false
): string | null {
  if (!data.getValid(index)) return null
  const { type, children, values, valueOffsets } = data
  if (DataType.isTimestamp(type)) {
    const text = timestamp(
      (values as BigInt64Array)[index]!,
      type.unit,
      type.timezone
    )
    return nested ? JSON.stringify(text) : text
  }
  if (DataType.isDate(type)) {
    const raw = values[index]!
    const date = new Date(
      Number(raw) * (type.unit === DateUnit.DAY ? 86_400_000 : 1)
    )
    const text = Number.isFinite(date.getTime())
      ? date.toISOString().split("T")[0]!
      : String(raw)
    return nested ? JSON.stringify(text) : text
  }
  if (DataType.isDictionary(type)) {
    return data.dictionary
      ? dictionaryValue(data.dictionary, Number(values[index]), nested)
      : null
  }
  if (DataType.isStruct(type)) {
    return `{${type.children
      .map(
        (field, i) =>
          `${JSON.stringify(field.name)}: ${formatCell(children[i]!, index, true) ?? "null"}`
      )
      .join(", ")}}`
  }
  if (DataType.isList(type) || DataType.isLargeList(type)) {
    return listValues(
      children[0]!,
      Number(valueOffsets[index]),
      Number(valueOffsets[index + 1])
    )
  }
  if (DataType.isFixedSizeList(type)) {
    return listValues(
      children[0]!,
      index * type.listSize,
      (index + 1) * type.listSize
    )
  }
  if (DataType.isMap(type)) {
    const pairs = []
    const [keys, items] = children[0]!.children
    for (
      let offset = Number(valueOffsets[index]);
      offset < Number(valueOffsets[index + 1]);
      offset++
    ) {
      pairs.push(
        `[${formatCell(keys!, offset, true) ?? "null"}, ${formatCell(items!, offset, true) ?? "null"}]`
      )
    }
    return `[${pairs.join(", ")}]`
  }
  if (DataType.isUnion(type)) {
    const child = type.typeIdToChildIndex[data.typeIds[index]!]!
    return formatCell(
      children[child]!,
      type.mode === UnionMode.Dense ? Number(valueOffsets[index]) : index,
      nested
    )
  }
  if (DataType.isInterval(type) && type.unit === IntervalUnit.MONTH_DAY_NANO) {
    const offset = index * 4
    const nanos =
      (BigInt(values[offset + 3]!) << 32n) +
      BigInt(Number(values[offset + 2]!) >>> 0)
    return `[${values[offset]}, ${values[offset + 1]}, ${nanos}]`
  }
  const value: unknown = new Vector([data]).get(index)
  if (value == null) return null
  if (DataType.isDecimal(type)) return decimal(String(value), type.scale)
  if (typeof value === "string") return nested ? JSON.stringify(value) : value
  if (typeof value === "number" && Object.is(value, -0)) return "-0"
  if (typeof value === "number" && nested && !Number.isFinite(value))
    return JSON.stringify(String(value))
  if (value instanceof Uint8Array) {
    const text =
      "0x" +
      Array.from(value, (byte) => byte.toString(16).padStart(2, "0")).join("")
    return nested ? JSON.stringify(text) : text
  }
  if (ArrayBuffer.isView(value)) return `[${String(value)}]`
  return String(value)
}
