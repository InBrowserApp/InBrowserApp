import {
  csvPreview,
  guardCsvDelimiters,
  previewCell,
} from "@workspace/record-csv/preview"
import { exceedsJsonLimits } from "@workspace/ui/lib/json-limits"

export type Result =
  | { error: "error" | "large" }
  | { error: "empty"; skipped: number }
  | { total: number; skipped: number; preview: string[][]; file: Blob }

const header = [
  "Card",
  "List",
  "Members",
  "Due date",
  "Labels",
  "Description",
  "Start date",
  "Due complete",
  "Card archived",
  "List archived",
  "Last activity",
  "URL",
  "Card ID",
]
const text = (value: unknown) => (typeof value === "string" ? value : "")
const flag = (value: unknown) =>
  typeof value === "boolean" ? String(value) : ""
type Item = Record<string, unknown>
function index<T>(items: unknown, value: (item: Item) => T) {
  const map = new Map<string, T>()
  if (Array.isArray(items))
    for (const item of items) {
      const key = text(item?.id)
      if (key) map.set(key, value(item))
    }
  return map
}
function cardLabels(card: Item, labels: Map<string, string>) {
  // Both arrays can contain IDs or objects. Keep first-seen order and
  // let embedded names enrich ID-only references from either array.
  const tags = new Map<string | Item, string>()
  for (const entries of [card.labels, card.idLabels]) {
    if (!Array.isArray(entries)) continue
    for (const entry of entries) {
      const id = text(entry) || text(entry?.id)
      const key = id || entry
      const value =
        text(entry?.name).trim() ||
        labels.get(id) ||
        tags.get(key) ||
        text(entry?.color)
      if (value || id) tags.set(key, value || "")
    }
  }
  return Array.from(tags, ([key, value]) => value || text(key))
}

function resolveIds(ids: unknown, names: Map<string, string>) {
  return Array.isArray(ids)
    ? ids.map((id) => names.get(id) || text(id)).filter(Boolean)
    : []
}

export async function convert(files: File[]): Promise<Result> {
  const [file] = files
  if (!file || files.length !== 1 || !/\.json$/i.test(file.name))
    return { error: "error" }
  if (file.size > 32 * 1024 * 1024) return { error: "large" }
  const raw = new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
  if (exceedsJsonLimits(raw, 1_000_000)) return { error: "large" }
  const board = JSON.parse(raw)
  if (!Array.isArray(board?.cards) || !Array.isArray(board.lists))
    return { error: "error" }
  if (board.cards.length > 50000) return { error: "large" }
  const lists = index(board.lists, (item) => item),
    members = index(
      board.members,
      (item) => text(item.fullName).trim() || text(item.username)
    ),
    labels = index(
      board.labels,
      (item) => text(item.name).trim() || text(item.color)
    )
  const rows: string[][] = []
  // Many cards can reference the same long names. Bound expansion before joining.
  let remaining = 16 * 1024 * 1024
  for (const card of board.cards) {
    const name = text(card?.name)
    if (!name.trim()) continue
    const listId = text(card.idList)
    const list = lists.get(listId)
    const people = resolveIds(card.idMembers, members)
    const tags = cardLabels(card, labels)
    const row = [
      name,
      text(list?.name) || listId,
      "",
      text(card.due),
      "",
      text(card.desc),
      text(card.start),
      flag(card.dueComplete),
      flag(card.closed),
      flag(list?.closed),
      text(card.dateLastActivity),
      text(card.url) || text(card.shortUrl),
      text(card.id),
    ]
    for (const cells of [row, people, tags])
      for (const cell of cells) remaining -= cell.length + 2
    if (remaining < 0) return { error: "large" }
    row[2] = people.join("; ")
    row[4] = tags.join("; ")
    rows.push(row.map(guardCsvDelimiters))
  }
  const skipped = board.cards.length - rows.length
  if (!rows.length) return { error: "empty", skipped }
  const data = csvPreview(rows)
  return {
    total: rows.length,
    skipped,
    preview: data.preview.map((row) => row.slice(0, 4).map(previewCell)),
    file: new Blob(["\uFEFF", header.join(","), "\r\n", data.csv, "\r\n"], {
      type: "text/csv;charset=utf-8",
    }),
  }
}
