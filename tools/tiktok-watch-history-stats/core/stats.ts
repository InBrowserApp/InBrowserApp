import { exceedsJsonLimits } from "@workspace/ui/lib/json-limits"

const videoLink =
  /^https?:\/\/(?:(?:www|m)\.)?tiktokv?\.com\/(?:share\/video|@[\w.-]+\/video|video|player\/v1)\/(\d{15,20})\/?(?:[?#]|$)/i

function calendarDay(raw: unknown) {
  if (typeof raw !== "string") return
  const day = /^20\d\d-\d\d-\d\d(?=[ T]|$)/.exec(raw)?.[0]
  if (!day) return
  const date = new Date(day)
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(day)
    ? day
    : undefined
}

function top(counts: Map<string, number>) {
  return [...counts]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([label, count]) => ({ label, count }))
}

export async function analyze(file: File) {
  if (file.size > 64 * 1024 * 1024) return "large"
  try {
    const json = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
    // Allow room for activity metadata alongside 500,000 watch records.
    if (exceedsJsonLimits(json, 2_000_000, 600_000)) return "large"
    const data = JSON.parse(json)
    const rows = [data?.["Your Activity"], data?.Activity]
      .flatMap((activity) => [
        activity?.["Watch History"]?.VideoList,
        activity?.["Video Browsing History"]?.VideoList,
      ])
      .find(Array.isArray)
    if (!rows) return "error"
    if (rows.length > 500_000) return "large"

    const videos = new Map<string, number>()
    const days = new Map<string, number>()
    let total = 0,
      missing = 0
    for (const row of rows) {
      const link = row?.Link
      const id = typeof link === "string" && videoLink.exec(link.trim())?.[1]
      if (!id) continue
      total++
      videos.set(id, (videos.get(id) ?? 0) + 1)
      const day = calendarDay(row.Date)
      if (day) days.set(day, (days.get(day) ?? 0) + 1)
      else missing++
    }
    if (!total) return "empty"
    return {
      total,
      distinct: videos.size,
      repeats: total - videos.size,
      skipped: rows.length - total,
      missing,
      videos: top(videos),
      days: top(days),
    }
  } catch {
    return "error"
  }
}
export type Result = Awaited<ReturnType<typeof analyze>>
