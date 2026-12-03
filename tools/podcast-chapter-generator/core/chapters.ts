type Chapter = { startTime: number; title: string }
type Problem = "invalidTimestamp" | "missingTitle" | "duplicate"

const entry = /^(?:\[([^\]]+)\]|\(([^)]+)\)|(\S+))(?:\s+(.*))?$/
const clock = /^(?:(\d+):)?(\d+):([0-5]\d)$/

function parseTime(token: string): number | undefined {
  const value = token
    .trim()
    .normalize("NFKC")
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/:$/, "")
    .replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (digit) =>
      String(digit.charCodeAt(0) % 16)
    )
  const match = clock.exec(value)
  if (!match) return undefined
  const [, hours, minutes, seconds] = match
  if (hours && !/^[0-5]\d$/.test(minutes!)) return undefined
  const time =
    Number(hours ?? 0) * 3600 + Number(minutes) * 60 + Number(seconds)
  return Number.isSafeInteger(time) ? time : undefined
}

export function parseChapters(source: string) {
  const chapters = new Map<number, Chapter>()
  const problems: { line: number; kind: Problem }[] = []
  for (const [index, raw] of source.split(/\r\n?|\n/).entries()) {
    const line = raw.trim().replace(/^[-*•]\s+/, "")
    if (!line) continue
    const match = entry.exec(line)
    const startTime = match && parseTime((match[1] ?? match[2] ?? match[3])!)
    const title = match?.[4]?.replace(/^[-–—|](?:\s+|$)/, "").trim()
    if (startTime === undefined || startTime === null) {
      problems.push({ line: index + 1, kind: "invalidTimestamp" })
    } else if (!title) {
      problems.push({ line: index + 1, kind: "missingTitle" })
    } else if (chapters.has(startTime)) {
      problems.push({ line: index + 1, kind: "duplicate" })
    } else {
      chapters.set(startTime, { startTime, title })
    }
  }
  return {
    chapters: [...chapters.values()].sort((a, b) => a.startTime - b.startTime),
    problems,
  }
}

function timestamp(seconds: number) {
  return [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]
    .map((part) => String(part).padStart(2, "0"))
    .join(":")
}

export function showNotes(chapters: Chapter[]) {
  return chapters
    .map(({ startTime, title }) => timestamp(startTime) + " " + title)
    .join("\n")
}

export function chaptersJson(chapters: Chapter[]) {
  return JSON.stringify({ version: "1.2.0", chapters }, null, 2) + "\n"
}
