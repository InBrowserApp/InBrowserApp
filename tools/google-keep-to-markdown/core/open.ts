import { openZipArchive } from "@workspace/archive/zip"

type Note = { title: string; file: File }
export type Batch = {
  notes: Note[]
  media: File[]
  missing: number
  skipped: number
}
export type Failure = "empty" | "missing" | "mediaOnly" | "large" | "invalid"
export type Input = { files: File[]; untitled: string }

function date(value: unknown) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0)
    return
  return new Date(value / 1000).toISOString()
}
const plain = (s: string) =>
  s
    .replace(/[\\*\x60_[\]<>~$|]|&(?=[a-zA-Z#])|#$/gm, "\\$&")
    .replace(/^([ \t]*)([#+=-])/gm, "$1\\$2")
    .replace(/^([ \t]*\d+)([.)])/gm, "$1\\$2")
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])
function object(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}
function decode(data: ArrayBuffer) {
  try {
    const note: unknown = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(data)
    )
    if (
      object(note) &&
      !note.isTrashed &&
      (date(note.createdTimestampUsec) || typeof note.isTrashed === "boolean")
    )
      return note
  } catch {
    // Count malformed JSON separately from readable notes in the same batch.
  }
  return undefined
}
function markdown(
  note: Record<string, unknown>,
  title: string,
  untitled: string,
  links: string[]
) {
  const meta: string[] = []
  const labels = list(note.labels).flatMap((l) =>
    object(l) && typeof l.name === "string" ? [l.name] : []
  )
  if (labels.length) meta.push("labels: " + JSON.stringify(labels))
  const created = date(note.createdTimestampUsec),
    edited = date(note.userEditedTimestampUsec)
  if (created) meta.push("created: " + created)
  if (edited) meta.push("updated: " + edited)
  if (note.isArchived === true) meta.push("archived: true")
  if (note.isPinned === true) meta.push("pinned: true")
  const sections: string[] = []
  if (typeof note.textContent === "string" && note.textContent.trim())
    sections.push(plain(note.textContent).replace(/\r\n?|\n/g, "  \n"))
  const tasks = list(note.listContent).flatMap((item) =>
    object(item) && typeof item.text === "string" && item.text.trim()
      ? [
          "- [" +
            (item.isChecked === true ? "x" : " ") +
            "] " +
            plain(item.text).replace(/\r\n?|\n/g, "  \n  "),
        ]
      : []
  )
  if (tasks.length) sections.push(tasks.join("\n"))
  if (!title && !sections.length && !links.length) return
  sections.unshift("# " + plain(title || untitled))
  if (meta.length) sections.unshift(["---", ...meta, "---"].join("\n"))
  return [...sections, ...links].join("\n\n") + "\n"
}

export async function openFiles({
  files,
  untitled,
}: Input): Promise<Batch | Failure> {
  const zipped = files.length === 1 && /\.zip$/i.test(files[0]!.name)
  if (!zipped && !files.every((file) => /\.json$/i.test(file.name)))
    return "invalid"
  const zip = zipped ? await openZipArchive(files[0]!) : undefined
  const notes: Note[] = []
  let missing = 0,
    skipped = 0,
    mediaBytes = 0
  const media = new Map<string, File>()
  try {
    const sizes = new Map(
      zip?.entries.filter((e) => e.kind === "file").map((e) => [e.path, e.size])
    )
    const sources = zip
      ? [...sizes]
          .filter(([path]) =>
            /^(?:(?:Takeout\/)?(?:Google )?Keep\/)?[^/]+\.json$/i.test(path)
          )
          .map(([path, size]) => ({
            path,
            size,
            read: () => zip.readEntry(path),
          }))
      : files.map((file) => ({
          path: file.name,
          size: file.size,
          read: () => file,
        }))
    if (
      sources.length > 10000 ||
      sources.reduce((s, f) => s + f.size, 0) > 64 * 1024 * 1024
    )
      return "large"
    for (const source of sources) {
      const data = decode(await (await source.read()).arrayBuffer())
      if (!data) {
        skipped++
        continue
      }
      const title =
        typeof data.title === "string"
          ? data.title.replace(/\s+/g, " ").trim()
          : ""
      const links: string[] = []
      const folder = source.path.slice(0, source.path.lastIndexOf("/") + 1)
      for (const a of list(data.attachments)) {
        const name =
          object(a) && typeof a.filePath === "string" ? a.filePath : ""
        const ext =
          /^[^/\\]+\.(png|jpe?g|gif|webp|heic|amr|m4a|mp3|wav|ogg|aac|3gp)$/i
            .exec(name)?.[1]
            ?.toLowerCase()
        const path = folder + name
        const size = sizes.get(path)
        if (!ext || !zip || !size) {
          missing++
          continue
        }
        let file = media.get(path)
        if (!file) {
          mediaBytes += size
          if (mediaBytes > 200 * 1024 * 1024) return "large"
          file = new File(
            [await zip.readEntry(path)],
            String(media.size + 1) + "." + ext
          )
          media.set(path, file)
        }
        const image = /^(png|jpe?g|gif|webp)$/.test(ext)
        links.push(
          (image ? "!" : "") + "[" + file.name + "](media/" + file.name + ")"
        )
      }
      const content = markdown(data, title, untitled, links)
      if (!content) {
        skipped++
        continue
      }
      const heading = title || untitled
      const stem = Array.from(heading.slice(0, 150))
        .slice(0, 60)
        .join("")
        .replace(/[<>:"/\\|?*\p{Cc}\p{Bidi_Control}#[\]^]/gu, "-")
      const name =
        String(notes.length + 1).padStart(4, "0") + "-" + stem + ".md"
      const file = new File([content], name, {
        type: "text/markdown;charset=utf-8",
      })
      notes.push({ title: heading, file })
    }
    if (notes.length)
      return { notes, skipped, missing, media: [...media.values()] }
    if (!missing) return "empty"
    return zip ? "missing" : "mediaOnly"
  } finally {
    await zip?.dispose()
  }
}
