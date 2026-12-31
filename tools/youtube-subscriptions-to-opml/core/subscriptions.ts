import Papa from "papaparse"
type Channel = { id: string; title: string }
export type List = { channels: Channel[]; skipped: number; duplicates: number }
export type Result = List | "invalid" | "empty" | "limit"

const visible = /[^\s\u2800\p{Default_Ignorable_Code_Point}]/u
export const channelId = /^UC[A-Za-z0-9_-]{22}$/
export function parse(text: string): Result {
  const channels: Channel[] = []
  const seen = new Set<string>()
  let skipped = 0,
    duplicates = 0,
    rows = 0
  let error: "invalid" | "limit" | undefined
  Papa.parse<string[]>(text, {
    delimiter: ",",
    skipEmptyLines: true,
    step({ data, errors }, parser) {
      if (errors.length || data.length !== 3) {
        error = "invalid"
        return parser.abort()
      }
      const id = data[0]!.trim()
      // Takeout localizes the header but keeps the column order.
      if (rows++ === 0 && !channelId.test(id)) return
      if (channels.length + skipped + duplicates >= 20000) {
        error = "limit"
        return parser.abort()
      }
      if (!channelId.test(id)) {
        skipped++
        return
      }
      if (seen.has(id)) {
        duplicates++
        return
      }
      seen.add(id)
      const title = data[2]!
        .replace(/\s+/g, " ")
        .replace(/[\p{Cc}\uFFFE\uFFFF]/gu, "")
        .trim()
      channels.push({ id, title: visible.test(title) ? title : id })
    },
  })
  return (
    error ?? (channels.length ? { channels, skipped, duplicates } : "empty")
  )
}
export function feed({ id }: Channel) {
  return "https://www.youtube.com/feeds/videos.xml?channel_id=" + id
}
export function opml(channels: Channel[]) {
  const xml = document.implementation.createDocument(null, "opml")
  const root = xml.documentElement
  root.setAttribute("version", "2.0")
  const head = root.appendChild(xml.createElement("head"))
  head.appendChild(xml.createElement("title")).textContent = "YouTube"
  const body = root.appendChild(xml.createElement("body"))
  const folder = body.appendChild(xml.createElement("outline"))
  folder.setAttribute("text", "YouTube")
  for (const channel of channels) {
    const node = folder.appendChild(xml.createElement("outline"))
    node.setAttribute("type", "rss")
    node.setAttribute("text", channel.title)
    node.setAttribute("title", channel.title)
    node.setAttribute("xmlUrl", feed(channel))
    node.setAttribute(
      "htmlUrl",
      "https://www.youtube.com/channel/" + channel.id
    )
  }
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    new XMLSerializer().serializeToString(xml)
  )
}
