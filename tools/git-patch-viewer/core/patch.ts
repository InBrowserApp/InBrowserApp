import { parsePatch } from "diff"

import type { StructuredPatch } from "diff"

type Row =
  | { kind: "hunk"; text: string }
  | { kind: "noNewline" }
  | {
      kind: "added" | "removed" | "context"
      text: string
      oldLine: number | undefined
      newLine: number | undefined
    }

export interface PatchFile {
  oldPath: string | undefined
  newPath: string | undefined
  kind: "created" | "deleted" | "renamed" | "copied" | "modified"
  binary: boolean
  oldMode: string | undefined
  newMode: string | undefined
  added: number
  removed: number
  rows: Row[]
}

export type PatchAnalysis =
  | { status: "ok"; files: PatchFile[] }
  | { status: "empty" | "combined" | "invalid" }
  | { status: "invalidAtLine"; line: number }

function kindOf(file: StructuredPatch): PatchFile["kind"] {
  if (file.isCreate || file.oldFileName === "/dev/null") return "created"
  if (file.isDelete || file.newFileName === "/dev/null") return "deleted"
  if (file.isRename) return "renamed"
  if (file.isCopy) return "copied"
  return "modified"
}

function pathsOf({
  oldFileName,
  newFileName,
  isGit,
}: StructuredPatch): [PatchFile["oldPath"], PatchFile["newPath"]] {
  const oldPath = oldFileName === "/dev/null" ? undefined : oldFileName
  const newPath = newFileName === "/dev/null" ? undefined : newFileName
  if (
    isGit &&
    (oldPath === undefined || oldPath.startsWith("a/")) &&
    (newPath === undefined || newPath.startsWith("b/"))
  ) {
    return [oldPath?.slice(2), newPath?.slice(2)]
  }
  return [oldPath, newPath]
}

const mailSeparator = /^From [a-f\d]{40,64} Mon Sep 17 00:00:00 2001$/
const filePrefix = "diff --git "

function trimMail(lines: string[]) {
  const envelopes = lines.flatMap((line, index) =>
    mailSeparator.test(line) ? [index] : []
  )
  envelopes.forEach((start, index) => {
    const end = envelopes[index + 1] ?? lines.length
    const message = lines.slice(start, end)
    const divider = message.findIndex(
      (line, index) =>
        line === "---" && /^ .+ \| /.test(message[index + 1] ?? "")
    )
    const firstPatch = message.findIndex(
      (line, index) => index > divider && line.startsWith(filePrefix)
    )
    lines.fill("", start, firstPatch < 0 ? end : start + firstPatch)
    const footer = message.lastIndexOf("-- ")
    // A real deletion of "- " has the same prefix as the mail footer. Leave
    // it in place when the remaining lines belong to the diff or are empty.
    const signature = message.slice(footer + 1).find((line) => line.trim())
    if (
      firstPatch >= 0 &&
      footer > firstPatch &&
      signature &&
      !/^(?:[-+ \\]|@@|diff --git )/.test(signature)
    ) {
      lines.fill("", start + footer, end)
    }
  })
}

function equalPaths(paths: string): string | undefined {
  // For --no-prefix mode-only and binary changes there are no ---/+++
  // headers. The two equal paths are separated at the midpoint.
  const middle = Math.floor(paths.length / 2)
  const path = paths.slice(0, middle)
  return paths[middle] === " " && path === paths.slice(middle + 1)
    ? path
    : undefined
}

function normalizePatch(lines: string[]): string {
  let from: string | undefined
  let to: string | undefined
  return lines
    .map((line) => {
      if (line === "GIT binary patch") return "Binary files differ"
      if (line.startsWith(filePrefix)) {
        from = to = equalPaths(line.slice(filePrefix.length))
        return from
          ? `${filePrefix}${prefixPath("a", from)} ${prefixPath("b", from)}`
          : line
      }
      if (/^@@\s/.test(line)) from = to = undefined
      const moved = /^(?:rename|copy) (from|to) (.*)$/.exec(line)
      if (moved?.[1] === "from") from = moved[2]
      if (moved?.[1] === "to") to = moved[2]

      // Extended headers describe actual repository paths, even with
      // --no-prefix. Keep Git's quoting and make synthetic prefixes explicit.
      if (
        from &&
        line.startsWith("--- ") &&
        line.trimEnd() !== "--- /dev/null"
      ) {
        return `--- ${prefixPath("a", from)}`
      }
      if (to && line.startsWith("+++ ") && line.trimEnd() !== "+++ /dev/null") {
        return `+++ ${prefixPath("b", to)}`
      }
      return line
    })
    .join("\n")
}

function prefixPath(prefix: string, path: string): string {
  return path.startsWith('"')
    ? `"${prefix}/${path.slice(1)}`
    : `"${prefix}/${path}"`
}

export function readGitPatch(source: string): PatchAnalysis {
  const lines = source
    .replace(/^\uFEFF/, "")
    .split("\n")
    .map((line) => (line.endsWith("\r") ? line.slice(0, -1) : line))
  trimMail(lines)
  if (
    lines.some(
      (line, index) =>
        /^@@@+ (?:-\d+(?:,\d+)? ){2,}\+\d+(?:,\d+)? @@@+/.test(line) ||
        (/^diff --(?:cc|combined) /.test(line) &&
          /^index [a-f\d]+(?:,[a-f\d]+)+\.\.[a-f\d]+/.test(
            lines[index + 1] ?? ""
          ))
    )
  ) {
    return { status: "combined" }
  }

  const headers = lines.flatMap((text, index) =>
    /^@@\s/.test(text) ? [{ text, line: index + 1 }] : []
  )
  let hunkIndex = 0
  let patches: StructuredPatch[]
  try {
    patches = parsePatch(normalizePatch(lines))
  } catch (error) {
    const line = error instanceof Error && /\bat line (\d+)/.exec(error.message)
    return line
      ? { status: "invalidAtLine", line: Number(line[1]) }
      : { status: "invalid" }
  }

  const files: PatchFile[] = []
  for (const file of patches) {
    const kind = kindOf(file)
    if (
      file.hunks.length === 0 &&
      kind === "modified" &&
      !file.isBinary &&
      !file.oldMode &&
      !file.newMode
    )
      continue

    const [oldPath, newPath] = pathsOf(file)
    const rows: Row[] = []
    let added = 0
    let removed = 0
    for (const hunk of file.hunks) {
      const header = headers[hunkIndex++]!
      if (
        !Number.isSafeInteger(hunk.oldStart + hunk.oldLines) ||
        !Number.isSafeInteger(hunk.newStart + hunk.newLines)
      ) {
        return {
          status: "invalidAtLine",
          line: header.line,
        }
      }
      rows.push({ kind: "hunk", text: header.text })
      let oldLine = hunk.oldStart
      let newLine = hunk.newStart
      for (const part of hunk.lines) {
        if (part.startsWith("\\")) {
          rows.push({ kind: "noNewline" })
          continue
        }
        const kind = part.startsWith("+")
          ? "added"
          : part.startsWith("-")
            ? "removed"
            : "context"
        if (kind === "added") added++
        if (kind === "removed") removed++
        rows.push({
          kind,
          text: part.slice(1),
          oldLine: kind === "added" ? undefined : oldLine++,
          newLine: kind === "removed" ? undefined : newLine++,
        })
      }
    }

    files.push({
      oldPath,
      newPath,
      kind,
      binary: file.isBinary ?? false,
      oldMode: file.oldMode,
      newMode: file.newMode,
      added,
      removed,
      rows,
    })
  }

  return files.length ? { status: "ok", files } : { status: "empty" }
}
