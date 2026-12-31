import { readBirthdays } from "@workspace/vcard/read"
import { isCalendarDate } from "@workspace/icalendar"
import { writeCalendar } from "@workspace/icalendar/write"

type Birthday = { name: string; day: string }
export type List = { birthdays: Birthday[]; skipped: number }
export type Request = File | { selected: Birthday[]; title: string }
export type Result = List | Blob | "empty" | "large" | "invalid"

function monthDay(raw: string) {
  const date = raw
    .trim()
    .replace(/^--(\d{2})-?(\d{2})$/, "2000-$1-$2")
    .replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3")
  return date.length === 10 && isCalendarDate(date) ? date.slice(5) : undefined
}

export async function convert(
  input: Request,
  now = new Date()
): Promise<Result> {
  if ("selected" in input) {
    const events = input.selected.map(({ name, day }) => {
      let year = now.getFullYear()
      const leap = day === "02-29"
      if (leap) while (!isCalendarDate(year + "-" + day)) year++
      return {
        title: input.title.replace("{name}", () => name),
        start: { value: year + "-" + day, zone: "" },
        duration: "P1D",
        transparent: true,
        recurrence: leap
          ? "FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=29"
          : "FREQ=YEARLY",
        location: "",
        description: "",
        uid: "",
      }
    })
    return new Blob([writeCalendar(events, now), "\r\n"], {
      type: "text/calendar;charset=utf-8",
    })
  }
  if (input.size > 8 * 1024 * 1024) return "large"
  try {
    const source = new TextDecoder("utf-8", { fatal: true }).decode(
      await input.arrayBuffer()
    )
    const birthdays: Birthday[] = []
    let skipped = 0
    for (const card of readBirthdays(source)) {
      if (birthdays.length + skipped >= 10000) return "large"
      const name = card.name.replace(/[\s\p{Cc}]+/gu, " ").trim()
      const day = monthDay(card.birthday)
      if (name && day) birthdays.push({ name, day })
      else skipped++
    }
    birthdays.sort((a, b) => a.day.localeCompare(b.day))
    return birthdays.length ? { birthdays, skipped } : "empty"
  } catch {
    return "invalid"
  }
}
