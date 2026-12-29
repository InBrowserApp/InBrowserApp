import { openZipArchive } from "@workspace/archive/zip"

export type Labels = { user: string; untitled: string }
const limit = 64 * 1024 * 1024

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value)
}

function message(item: unknown, user: string) {
  if (!record(item) || (item.sender !== "human" && item.sender !== "assistant"))
    return
  const { content, text } = item
  const body =
    Array.isArray(content) && content.length
      ? content
          .filter(
            (block) =>
              record(block) &&
              block.type === "text" &&
              typeof block.text === "string"
          )
          .map((block) => block.text)
          .join("\n\n")
      : text
  if (typeof body !== "string" || !body.trim()) return
  return "## " + (item.sender === "human" ? user : "Claude") + "\n\n" + body
}

async function parse(file: Blob, labels: Labels) {
  if (file.size > limit) return "large"
  const data: unknown = JSON.parse(
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  if (!Array.isArray(data)) return "invalid"
  if (data.length > 10000) return "large"
  const notes: { title: string; file: File }[] = []
  let recognized = false
  for (const chat of data) {
    if (!record(chat) || !Array.isArray(chat.chat_messages)) continue
    recognized = true
    const parts = chat.chat_messages
      .map((item: unknown) => message(item, labels.user))
      .filter(Boolean)
    if (!parts.length) continue
    const title =
      (typeof chat.name === "string" &&
        chat.name.replace(/\s+/gu, " ").trim()) ||
      labels.untitled
    const stem = Array.from(title.slice(0, 120))
      .slice(0, 60)
      .join("")
      .replace(/[<>:"/\\|?*\p{Cc}\p{Bidi_Control}]/gu, "-")
    const name = String(notes.length + 1).padStart(4, "0") + "-" + stem + ".md"
    const file = new File(
      ["# " + title + "\n\n" + parts.join("\n\n") + "\n"],
      name,
      { type: "text/markdown;charset=utf-8" }
    )
    notes.push({ title, file })
  }
  if (data.length && !recognized) return "invalid"
  return notes.length ? { notes, skipped: data.length - notes.length } : "empty"
}

export async function openFiles([file]: File[], labels: Labels) {
  if (!file) return "invalid"
  if (/\.json$/i.test(file.name)) return parse(file, labels)
  if (!/\.zip$/i.test(file.name)) return "invalid"
  const zip = await openZipArchive(file, "archive", { checkCrc32: true })
  try {
    const entries = zip.entries.filter(
      (e) =>
        e.kind === "file" &&
        /^(?:[^/]+\/)?conversations\.json$/i.test(e.path) &&
        !/^(?:__MACOSX|files)\//i.test(e.path)
    )
    const roots = entries.filter((e) => !e.path.includes("/"))
    const [entry, other] = roots.length ? roots : entries
    if (!entry) return "missing"
    if (other) return "invalid"
    if (entry.size > limit) return "large"
    return parse(await zip.readEntry(entry.path), labels)
  } finally {
    await zip.dispose()
  }
}
