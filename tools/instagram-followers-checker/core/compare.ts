import { openZipArchive } from "@workspace/archive/zip"

export const groups = ["onlyFollowing", "onlyFollowers", "mutual"] as const
export type Group = (typeof groups)[number]
export type Report = Record<Group, string[]>
export type Result = Report | "invalid" | "large" | "missing"
const maxBytes = 64 * 1024 * 1024
const listFile = /^(followers|following)(?:_(\d+))?\.json$/i

function handle(value: unknown) {
  if (
    typeof value === "string" &&
    value.length <= 30 &&
    /^\w+(?:\.\w+)*$/.test(value)
  )
    return value.toLowerCase()
  return undefined
}

function username(record: unknown) {
  if (!record || typeof record !== "object") return
  const data =
    "string_list_data" in record ? record.string_list_data : undefined
  if (data !== undefined && (!Array.isArray(data) || data.length > 1)) return
  const item = data?.[0]
  const name = handle(item?.value) ?? handle("title" in record && record.title)
  if (name || typeof item?.href !== "string") return name

  const match =
    /^https:\/\/(?:www\.)?instagram\.com\/(?:_u\/)?([\w.]+)\/?(?:[?#].*)?$/i.exec(
      item.href
    )
  const profile = handle(match?.[1])
  if (
    profile &&
    !/^(?:_u|explore|accounts|direct|stories|reels|p|reel|tv)$/.test(profile)
  )
    return profile
  return undefined
}

type Source = { name: string; size: number; read: () => Promise<Blob> }
async function compare(files: Source[]): Promise<Result> {
  const followers = new Set<string>(),
    following = new Set<string>()
  const parts = new Set<number>()
  let hasFollowing = false
  let bytes = 0,
    count = 0
  const decoder = new TextDecoder("utf-8", { fatal: true })
  for (const file of files) {
    const match = listFile.exec(file.name)
    if (!match || match[2]?.startsWith("0")) return "invalid"
    const isFollowing = match[1]!.toLowerCase() === "following"
    if (isFollowing) {
      if (hasFollowing || match[2]) return "invalid"
      hasFollowing = true
    } else {
      const part = Number(match[2] ?? 0)
      if (parts.has(part)) return "invalid"
      parts.add(part)
    }
    if (bytes + file.size > maxBytes) return "large"
    const blob = await file.read()
    bytes += blob.size
    if (bytes > maxBytes) return "large"
    const json = JSON.parse(decoder.decode(await blob.arrayBuffer()))
    const rows = Array.isArray(json)
      ? json
      : json?.[
          isFollowing ? "relationships_following" : "relationships_followers"
        ]
    if (!Array.isArray(rows)) return "invalid"
    count += rows.length
    if (count > 500000) return "large"
    const list = isFollowing ? following : followers
    for (const row of rows) {
      const name = username(row)
      if (!name) return "invalid"
      list.add(name)
    }
  }
  if (!hasFollowing || !parts.size) return "missing"
  if (parts.has(0) && parts.size !== 1) return "invalid"
  for (const part of parts) if (part > parts.size) return "missing"
  const onlyFollowing: string[] = [],
    mutual: string[] = []
  // Removing mutuals leaves just the followers you don't follow back.
  for (const name of following)
    (followers.delete(name) ? mutual : onlyFollowing).push(name)
  return {
    onlyFollowing: onlyFollowing.sort(),
    onlyFollowers: [...followers].sort(),
    mutual: mutual.sort(),
  }
}

export async function analyze(files: File[]): Promise<Result> {
  if (files.length !== 1 || !files[0]!.name.toLowerCase().endsWith(".zip"))
    return compare(
      files.map((file) => ({
        name: file.name,
        size: file.size,
        read: async () => file,
      }))
    )
  const zip = await openZipArchive(files[0]!, "archive")
  try {
    const sources: Source[] = []
    let directory: string | undefined
    for (const { path, kind, size } of zip.entries) {
      if (kind !== "file") continue
      const start = path.lastIndexOf("/") + 1
      const name = path.slice(start)
      if (!listFile.test(name)) continue
      const parent = path.slice(0, start)
      if (directory !== undefined && directory !== parent) return "invalid"
      directory = parent
      sources.push({ name, size, read: () => zip.readEntry(path) })
    }
    return await compare(sources)
  } finally {
    await zip.dispose()
  }
}
