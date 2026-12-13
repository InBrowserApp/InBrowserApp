type Sum =
  | { status: "empty" }
  | { status: "invalid"; line: number }
  | { status: "valid"; seconds: number }

function parseTerm(term: string) {
  const parts =
    /^(\d+):([0-5]?\d)(?::([0-5]?\d))?$/.exec(term) ??
    /^(?:(\d+)\s*h\s*)?(?:(\d+)\s*m\s*)?(?:(\d+)\s*s)?$/i.exec(term)
  if (!term || !parts) return null
  const [, hours = "0", minutes = "0", seconds = "0"] = parts
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds)
}

export function sumDurations(input: string): Sum {
  if (!input.trim()) return { status: "empty" }
  let seconds = 0
  const lines = input
    .replace(/[０-９：＋－]/g, (c) =>
      String.fromCharCode(c.charCodeAt(0) - 0xfee0)
    )
    .replace(/[٠-٩۰-۹०-९]/g, (c) =>
      String(c.charCodeAt(0) - (c <= "٩" ? 0x660 : c <= "۹" ? 0x6f0 : 0x966))
    )
    .replaceAll("−", "-")
    .split(/\r\n?|\n/)
  for (const [index, raw] of lines.entries()) {
    const line = raw.trim()
    if (!line) continue
    for (const piece of line.split(/(?=[+-])/)) {
      const value = parseTerm(piece.replace(/^[+-]/, "").trim())
      if (value === null || !Number.isSafeInteger(value))
        return { status: "invalid", line: index + 1 }
      seconds += piece.startsWith("-") ? -value : value
      if (!Number.isSafeInteger(seconds))
        return { status: "invalid", line: index + 1 }
    }
  }
  return { status: "valid", seconds }
}

export function formatDuration(seconds: number) {
  const magnitude = Math.abs(seconds)
  const hours = Math.floor(magnitude / 3600)
  const minutes = Math.floor(magnitude / 60) % 60
  return (
    (seconds < 0 ? "-" : "") +
    [
      hours,
      String(minutes).padStart(2, "0"),
      String(magnitude % 60).padStart(2, "0"),
    ].join(":")
  )
}
