import { normalizeDigits } from "@workspace/ui/lib/file-size-input"

// Keep spaces while typing and prevent RTL digits from reordering the pair.
export function normalizePair(raw: string) {
  return raw
    .replace(/[０-９．，；＋－٠-٩۰-۹]+/gu, normalizeDigits)
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/[−﹣]/g, "-")
    .replaceAll("٫", ".")
    .replaceAll("،", ",")
    .replaceAll("؛", ";")
    .replace(/[०-९๐-๙]/g, (d) =>
      String(d.charCodeAt(0) - (d < "๐" ? 0x966 : 0xe50))
    )
}

export function parsePair(raw: string) {
  const s = raw.trim()
  if (!s) return null
  const parts = s.includes(";")
    ? s.split(";", 3).map((v) => v.replace(",", "."))
    : s.split(",", 3)
  if (
    parts.length !== 2 ||
    !parts.every((v) => /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v.trim()))
  )
    return "invalid"
  const lat = Number(parts[0]),
    lon = Number(parts[1])
  return Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? { lat, lon } : "invalid"
}

export function formatPair(point: { lat: number; lon: number }) {
  return [point.lat, point.lon]
    .map((n) =>
      n
        .toFixed(7)
        .replace(/\.?0+$/, "")
        .replace(/^-0$/, "0")
    )
    .join(", ")
}
