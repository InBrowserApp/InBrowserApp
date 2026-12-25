import { parseISODateInput } from "@workspace/calendar-date"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
export type Clock = { date: string; time: string }
export const formats = ["YYYY-MM-DD", "DD/MM/YYYY", "MM/DD/YYYY"] as const
export const corners = [
  "bottomRight",
  "bottomLeft",
  "topRight",
  "topLeft",
] as const
export const colors = ["amber", "white"] as const
export type Style = {
  format: (typeof formats)[number]
  position: (typeof corners)[number]
  color: (typeof colors)[number]
  size: number
  showTime: boolean
}
export const defaults: Style = {
  format: "YYYY-MM-DD",
  position: "bottomRight",
  size: 5,
  color: "amber",
  showTime: false,
}
function validTime(time: string) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time)
}
export function capture(raw: unknown): Clock {
  const match =
    typeof raw === "string" &&
    /^(\d{4}):(\d\d):(\d\d) (\d\d:\d\d):[0-5]\d$/.exec(raw.trim())
  if (match) {
    const date = match[1] + "-" + match[2] + "-" + match[3]
    const time = match[4]!
    if (parseISODateInput(date) && validTime(time)) return { date, time }
  }
  return { date: "", time: "" }
}
export function caption({ date, time }: Clock, { format, showTime }: Style) {
  if (!parseISODateInput(date) || (showTime && !validTime(time))) return ""
  const [year, month, day] = date.split("-")
  const label =
    format === "YYYY-MM-DD"
      ? date
      : format === "DD/MM/YYYY"
        ? [day, month, year].join("/")
        : [month, day, year].join("/")
  return showTime ? label + " " + time : label
}
export function filename(name: string, jpeg: boolean, index?: number) {
  const stem =
    name
      .replace(/\.[^.]*$/, "")
      .replace(/[<>:"/\\|?*\p{Cc}\p{Cf}]/gu, "_")
      .replace(/^\.+/, "")
      .trim() || "photo"
  const prefix =
    index === undefined ? "" : String(index + 1).padStart(2, "0") + "-"
  const suffix = jpeg ? "-dated.jpg" : "-dated.png"
  return fitDownloadName(prefix + stem, suffix.length) + suffix
}
