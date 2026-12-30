import { readHistory } from "@workspace/youtube-history"

type Item = { label: string; count: number }
function count(items: Map<string, Item>, key: string, label: string) {
  const item = items.get(key)
  if (item) item.count++
  else items.set(key, { label, count: 1 })
}
function top(items: Map<string, Item>) {
  return [...items.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)
    .map(({ label, count }) => ({
      label:
        label.length > 200
          ? label.slice(0, 199).replace(/[\uD800-\uDBFF]$/, "") + "…"
          : label,
      count,
    }))
}
export async function analyze(file: File) {
  const videos = new Map<string, Item>()
  const channels = new Map<string, Item>()
  let missing = 0
  const result = await readHistory(
    file,
    ({ title, channel, channelUrl }, id) => {
      count(videos, id, title.trim() || id)
      const name = channel.trim()
      const channelId = channelUrl.match(
        /^https?:\/\/(?:www\.|m\.|music\.)?youtube\.com\/channel\/([\w-]+)(?:[/?#]|$)/i
      )?.[1]
      if (channelId) count(channels, "id:" + channelId, name || channelId)
      else if (name) count(channels, "name:" + name, name)
      else missing++
    }
  )
  if ("error" in result) return result.error
  return {
    ...result,
    distinct: videos.size,
    repeats: result.total - videos.size,
    missing,
    videos: top(videos),
    channels: top(channels),
  }
}
export type Result = Awaited<ReturnType<typeof analyze>>
