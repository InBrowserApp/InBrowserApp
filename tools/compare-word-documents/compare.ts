import { diffArrays, diffLines, diffWordsWithSpace, type Change } from "diff"
import { readDocx } from "@workspace/document-reader/docx-text"

type ReadResult =
  | { kind: "text"; text: string }
  | { kind: "invalid" | "noText"; name: string }

export type Result =
  | { kind: "changes"; parts: Change[] }
  | { kind: "same" | "tooDifferent" | "failed" }
  | Exclude<ReadResult, { kind: "text" }>

async function read(file: File): Promise<ReadResult> {
  try {
    if (!/\.docx$/i.test(file.name)) return { kind: "invalid", name: file.name }
    const text = await readDocx(file, "compare")
    return text.trim()
      ? { kind: "text", text }
      : { kind: "noText", name: file.name }
  } catch {
    return { kind: "invalid", name: file.name }
  }
}

export async function compareFiles(
  originalFile: File,
  revisedFile: File
): Promise<Result> {
  const [original, revised] = await Promise.all([
    read(originalFile),
    read(revisedFile),
  ])
  if (original.kind !== "text") return original
  if (revised.kind !== "text") return revised

  if (original.text === revised.text) return { kind: "same" }
  const parts =
    compareWords(original.text, revised.text) ??
    diffLines(original.text, revised.text, { timeout: 4500 })
  return parts ? { kind: "changes", parts } : { kind: "tooDifferent" }
}

function compareWords(original: string, revised: string) {
  const options = { timeout: 2500 }
  if (typeof Intl.Segmenter !== "function")
    return diffWordsWithSpace(original, revised, options)

  const segmenter = new Intl.Segmenter(undefined, { granularity: "word" })
  const words = (text: string) =>
    Array.from(segmenter.segment(text), (part) => part.segment)
  return diffArrays(words(original), words(revised), options)?.map((part) => ({
    ...part,
    value: part.value.join(""),
  }))
}
