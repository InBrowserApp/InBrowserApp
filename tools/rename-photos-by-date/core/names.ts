import { parseISODateInput } from "@workspace/calendar-date"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"

export type Capture = { stamp: string } | { error: "missing" | "unreadable" }
export function capture(value: unknown): Capture {
  const match =
    typeof value === "string" &&
    /^(\d{4}):(\d\d):(\d\d) ((?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d)$/.exec(
      value.trim()
    )
  if (match) {
    const day = match.slice(1, 4).join("-")
    if (parseISODateInput(day))
      return { stamp: day + "_" + match[4]!.replaceAll(":", "-") }
  }
  return { error: "missing" }
}

export function names(
  files: File[],
  captures: Capture[],
  compact: boolean,
  keep: boolean
) {
  const used = new Set<string>()
  return files.map((file, i) => {
    const info = captures[i]!
    if ("error" in info) return { file, error: info.error }
    const dot = file.name.lastIndexOf(".")
    const ext = file.name.slice(dot)
    const stamp = compact ? info.stamp.replaceAll("-", "") : info.stamp
    const original = file.name
      .slice(0, dot)
      .replace(/[<>:"/\\|?*\p{Cc}\p{Bidi_Control}]/gu, "_")
      .trim()
    // Leave space for the largest suffix in a 300-file selection.
    const base = fitDownloadName(
      stamp + (keep && original ? "_" + original : "") + ext,
      4
    ).slice(0, -ext.length)
    for (let n = 1; ; n++) {
      const path =
        base + (n === 1 ? "" : "_" + String(n).padStart(3, "0")) + ext
      const key = path.normalize("NFC").toUpperCase()
      if (!used.has(key)) {
        used.add(key)
        return { file, path }
      }
    }
  })
}
