import { visit } from "jsonc-parser"
import { diffChars, type Change } from "diff"
import { jsonrepair, JSONRepairError } from "jsonrepair"

export type Result =
  | { kind: "valid"; text: string }
  | { kind: "repaired"; text: string; string: boolean; changes?: Change[] }
  | {
      kind: "failed"
      location?: { line: number; column: number; offset: number }
    }

function valid(text: string) {
  try {
    JSON.parse(text)
    return true
  } catch {
    return false
  }
}

function locate(text: string, position: number) {
  // The textarea uses LF even for CRLF files. Browser selections count UTF-16 units.
  const normalized = text.slice(0, position).replace(/\r\n?/g, "\n")
  let line = 1
  let column = 1
  for (const character of normalized) {
    if (character === "\n") {
      line++
      column = 1
    } else column++
  }
  return { line, column, offset: normalized.length }
}

export function repair(original: string): Result {
  if (valid(original)) return { kind: "valid", text: original }
  let text: string
  try {
    text = jsonrepair(original)
  } catch (error) {
    return {
      kind: "failed",
      location:
        error instanceof JSONRepairError
          ? locate(original, error.position)
          : undefined,
    }
  }
  if (!valid(text)) {
    // A parser position in a failed repair would point into a different document.
    let firstError = original.length
    visit(
      original,
      {
        onError: (_, offset) => {
          firstError = Math.min(firstError, offset)
        },
      },
      { disallowComments: true }
    )
    return { kind: "failed", location: locate(original, firstError) }
  }
  // Character diffs expand both strings into arrays. Limit only the optional preview.
  const changes =
    original.length + text.length <= 500_000
      ? diffChars(original, text, { maxEditLength: 1000, timeout: 300 })
      : undefined
  return {
    kind: "repaired",
    text,
    string: text.trimStart().startsWith('"'),
    changes,
  }
}
