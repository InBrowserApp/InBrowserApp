import { openArchive, slidePaths } from "./archive"
import { placeholder } from "./styles"
import { attr, child, children, descendants, is, P } from "./xml"

export function readSpeakerNotes(
  bytes: Uint8Array,
  indices: readonly number[]
): string[] {
  const archive = openArchive(bytes)
  const paths = slidePaths(archive)
  return indices.map((index) => {
    const path = paths[index]
    if (!path) throw new Error("invalid")
    const notes = archive.related(archive.part(path), "notesSlide")
    if (!notes) return ""
    if (!is(notes.root, "notes", P)) throw new Error("invalid")
    const master = archive.related(notes, "notesMaster")
    const bodyIndices = new Set(
      descendants(master?.root, "sp", P)
        .map(placeholder)
        .filter((marker) => attr(marker, "type") === "body")
        .map((marker) => attr(marker, "idx") ?? "0")
    )
    return descendants(notes.root, "sp", P)
      .filter((shape) => {
        const marker = placeholder(shape)
        if (!marker) return false
        const type = attr(marker, "type")
        return (
          type === "body" ||
          (!type && bodyIndices.has(attr(marker, "idx") ?? "0"))
        )
      })
      .flatMap((shape) => children(child(shape, "txBody", P)))
      .filter((block) => is(block, "p"))
      .map((paragraph) =>
        children(paragraph)
          .map((run) => {
            if (is(run, "br")) return "\n"
            return child(run, "t")?.text ?? ""
          })
          .join("")
      )
      .join("\n")
  })
}
