import { calendar } from "@workspace/calendar-date/month"

export const perPage = 15
export function roster(text: string) {
  const names: string[] = []
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    const name = line.trim()
    if (!name) continue
    if (names.length === 150) return { error: "tooMany" } as const
    if (Array.from(name).length > 32)
      return { error: "longName", line: index + 1 } as const
    names.push(name)
  }
  return { names, pages: Math.max(1, Math.ceil(names.length / perPage)) }
}

export function sessions(
  year: number,
  month: number,
  selected: boolean[],
  lang: string
) {
  const { title, weeks } = calendar(year, month, 1, lang)
  const narrow = new Intl.DateTimeFormat(lang, {
    timeZone: "UTC",
    weekday: "narrow",
  })
  const labels = selected.map((_, i) => narrow.format(Date.UTC(2024, 0, 1 + i)))
  const dates = weeks.flatMap((week) =>
    week.flatMap((day, i) =>
      day && selected[i] ? [{ day, weekday: labels[i] }] : []
    )
  )
  return { title, dates }
}
