function digits(value: string) {
  return value
    .trim()
    .normalize("NFKC")
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/[٠-٩۰-۹]/g, (c) => String(c.charCodeAt(0) % 16))
}

function time(value: string) {
  const match = /^(?:(\d+):([0-5]\d)|(\d+)):([0-5]\d)$/.exec(digits(value))
  if (!match) return
  const seconds =
    Number(match[1] ?? 0) * 3600 +
    Number(match[2] ?? match[3]) * 60 +
    Number(match[4])
  return Number.isSafeInteger(seconds) ? seconds : undefined
}

function stamp(seconds: number) {
  const h = Math.floor(seconds / 3600)
  const pad = (n: number) => String(n).padStart(2, "0")
  return (
    (h ? h + ":" : "") +
    pad(Math.floor(seconds / 60) % 60) +
    ":" +
    pad(seconds % 60)
  )
}

type Problem = {
  line: number
  kind: "format" | "title" | "zero" | "order" | "short" | "last"
}

export function check(source: string, duration: string, shift: string) {
  const end = time(duration)
  const invalidDuration = !!duration.trim() && end === undefined
  const offset = digits(shift).replace(/^−/, "-") || "0"
  const invalidShift =
    !/^[+-]?\d+$/.test(offset) || !Number.isSafeInteger(Number(offset))
  const rows = source
    .split(/\r\n?|\n/)
    .map((raw, i) => ({ text: raw.trim(), line: i + 1 }))
    .filter((row) => row.text)
  const problems: Problem[] = []
  const output: string[] = []
  let previous = 0
  for (const [i, { text, line }] of rows.entries()) {
    const match = /^(?:\[([^\]]+)\]|\(([^)]+)\)|(\S+))(?:\s+(.*))?$/u.exec(
      text.replace(/^[-*•]\s+/, "")
    )
    const start = time(match?.[1] ?? match?.[2] ?? match?.[3] ?? "")
    const title = match?.[4]?.replace(/^[-–—|](?:\s+|$)/, "").trim()
    if (start === undefined) {
      problems.push({ line, kind: "format" })
      continue
    }
    if (!title) {
      problems.push({ line, kind: "title" })
      continue
    }
    const shifted = start + (i && !invalidShift ? Number(offset) : 0)
    if (!Number.isSafeInteger(shifted))
      return {
        invalidShift: true,
        invalidDuration,
        problems,
        count: rows.length,
        output: "",
      }
    if (!i && start !== 0) problems.push({ line, kind: "zero" })
    else if (i && shifted <= previous) problems.push({ line, kind: "order" })
    else if (i && shifted - previous < 10)
      problems.push({ line, kind: "short" })
    else if (i === rows.length - 1 && end !== undefined && end - shifted < 10)
      problems.push({ line, kind: "last" })
    previous = shifted
    output.push(stamp(shifted) + " " + title)
  }
  return {
    invalidDuration,
    invalidShift,
    problems,
    count: rows.length,
    output:
      invalidDuration || invalidShift || problems.length || rows.length < 3
        ? ""
        : output.join("\n"),
  }
}
