import { SaxesParser } from "saxes"
import { convert, type Article } from "./markdown"
export type Batch = { notes: ReturnType<typeof convert>[]; skipped: number }
export type Failure = "invalid" | "empty" | "large"
const mb = 1024 * 1024
function article(): Article {
  return {
    title: "",
    type: "",
    slug: "",
    date: "",
    categories: [],
    tags: [],
    html: "",
    protected: false,
    status: "",
  }
}

export async function openFile(
  file: File,
  untitled: string,
  signal: AbortSignal
): Promise<Batch | Failure> {
  if (file.size > 16 * mb) return "large"
  const xml = new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
  const parser = new SaxesParser()
  const path: string[] = []
  let version = false,
    domain = "",
    text = "",
    item: Article | undefined
  const notes: Batch["notes"] = []
  let skipped = 0
  const limit = new Error("large")
  parser.on("doctype", () => {
    throw new Error("doctype")
  })
  parser.on("opentag", (tag) => {
    path.push(tag.name)
    if (
      path.length === 3 &&
      tag.name === "item" &&
      path[0] === "rss" &&
      path[1] === "channel"
    )
      item = article()
    if (path.length === 4 && item) {
      text = ""
      domain = tag.attributes.domain ?? ""
    }
  })
  function append(value: string) {
    if (item && path.length === 4) text += value
  }
  parser.on("text", append)
  parser.on("cdata", append)
  parser.on("closetag", (tag) => {
    path.pop()
    if (
      path.length === 2 &&
      tag.name === "wp:wxr_version" &&
      path[1] === "channel"
    )
      version = true
    if (!item) return
    if (path.length === 3) {
      const value = text.trim()
      switch (tag.name) {
        case "title":
          item.title = value
          break
        case "wp:post_name":
          item.slug = value
          break
        case "wp:post_type":
          item.type = value
          break
        case "wp:status":
          item.status = value
          break
        case "wp:post_password":
          item.protected ||= !!text
          break
        case "wp:post_date":
          if (/^\d{4}-\d\d-\d\d /.test(value) && !value.startsWith("0000"))
            item.date = value.replace(" ", "T")
          break
        case "content:encoded":
          item.html = text
          break
        case "category":
          if (domain === "category") item.categories.push(value)
          if (domain === "post_tag") item.tags.push(value)
          break
      }
    }
    if (path.length === 2) {
      if (
        item.status === "publish" &&
        !item.protected &&
        ["post", "page"].includes(item.type)
      ) {
        if (notes.length >= 5000 || new Blob([item.html]).size > mb) throw limit
        notes.push(convert(item, notes.length + 1, untitled))
      } else skipped++
      item = undefined
    }
  })
  try {
    for (let i = 0; i < xml.length; i += 65536) {
      signal.throwIfAborted()
      parser.write(xml.slice(i, i + 65536))
      if (i + 65536 < xml.length)
        await new Promise((resolve) => setTimeout(resolve, 0))
    }
    parser.close()
  } catch (e) {
    if (e === limit) return "large"
    throw e
  }
  if (!version) return "invalid"
  if (!notes.length) return "empty"
  return { notes, skipped }
}
