import { SaxesParser } from "saxes"

export const statuses = ["errorStatus", "failed", "skipped", "passed"] as const
export type Status = (typeof statuses)[number]
export type Case = {
  name: string
  id: number
  suite: { name: string }
  className: string
  seconds: string
  status: Status
  details: string
}
export type Result =
  | { cases: Case[] }
  | { error: "large" | "invalid" | "empty" | "error" }

const outcomes = new Map<string, Status>([
  ["error", "errorStatus"],
  ["failure", "failed"],
  ["skipped", "skipped"],
])

function invalid(): never {
  throw Error("Invalid JUnit report")
}

export async function readReport(file: File): Promise<Result> {
  if (file.size > 20 * 1024 * 1024) return { error: "large" }
  const parser = new SaxesParser()
  const path: string[] = []
  let pathSize = 0
  const suites: { name: string }[] = []
  const cases: Case[] = []
  let current: Case | undefined
  let capture = false
  let chunks: string[] = []
  function text(value: string) {
    if (capture) chunks.push(value)
  }
  parser.on("doctype", invalid)
  parser.on("text", text)
  parser.on("cdata", text)
  parser.on("opentag", ({ name, attributes: a }) => {
    const parent = path.at(-1)
    path.push(name)
    if (
      (!parent && name !== "testsuites" && name !== "testsuite") ||
      path.length > 128
    )
      invalid()
    if (name === "testsuite") {
      if (parent && parent !== "testsuite" && parent !== "testsuites") invalid()
      const suiteName = [suites.at(-1)?.name, a.name]
        .filter(Boolean)
        .join(" / ")
      // Bound repeated parent names when deeply nested suites share a long prefix.
      pathSize += suiteName.length
      if (pathSize > 20 * 1024 * 1024) throw RangeError()
      suites.push({ name: suiteName })
    } else if (name === "testcase") {
      if (parent !== "testsuite" || !a.name?.trim()) invalid()
      const time = a.time?.trim()
      current = {
        id: cases.length,
        name: a.name,
        suite: suites.at(-1)!,
        className: a.classname ?? "",
        seconds:
          time && /^\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(time) ? time : "",
        status: "passed",
        details: "",
      }
    } else if (parent === "testcase") {
      const outcome = outcomes.get(name)
      if (
        outcome &&
        statuses.indexOf(outcome) < statuses.indexOf(current!.status)
      )
        current!.status = outcome
      capture = !!outcome || name === "system-out" || name === "system-err"
      if (capture)
        chunks.push([name, a.type, a.message].filter(Boolean).join(" · "), "\n")
    }
  })
  parser.on("closetag", () => {
    const name = path.pop()
    if (name === "testsuite") suites.pop()
    if (name === "testcase") {
      current!.details = chunks.join("").trim()
      cases.push(current!)
      if (cases.length > 50000) throw RangeError()
      chunks = []
      current = undefined
    }
    if (capture && path.at(-1) === "testcase") {
      chunks.push("\n\n")
      capture = false
    }
  })
  const bytes = await file.arrayBuffer()
  try {
    parser
      .write(new TextDecoder("utf-8", { fatal: true }).decode(bytes))
      .close()
  } catch (e) {
    return { error: e instanceof RangeError ? "large" : "invalid" }
  }
  if (!cases.length) return { error: "empty" }
  return {
    cases: cases.sort(
      (a, b) => statuses.indexOf(a.status) - statuses.indexOf(b.status)
    ),
  }
}
