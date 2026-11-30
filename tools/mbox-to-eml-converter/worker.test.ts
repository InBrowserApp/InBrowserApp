import { ZipReader, BlobReader, Uint8ArrayWriter } from "@zip.js/zip.js"
import { afterEach, expect, test, vi } from "vitest"
import type { Reply } from "./worker"
import { sampleMailbox } from "./sample"

async function run(file: Blob) {
  const replies: Reply[] = []
  const worker = {
    postMessage: (reply: Reply) => replies.push(reply),
    onmessage: async (_event: { data: Blob }) => {},
  }
  vi.stubGlobal("self", worker)
  vi.resetModules()
  await import("./worker")
  await worker.onmessage({ data: file })
  return replies
}

afterEach(() => {
  vi.unstubAllGlobals()
})

test("exports original MIME and body data in archive order", async () => {
  const subjectless = `From sam@example.test Thu Jun 18 11:00:00 2026
From: sender@example.test
Content-Type: application/octet-stream
Content-Transfer-Encoding: binary

>From a quoted line
`
  const sameSubject = `From sam@example.test Fri Jun 19 11:00:00 2026
Subject: Trail survey follow-up: July / August

Body
`
  const file = new Blob([
    sampleMailbox(),
    "\n",
    subjectless,
    Uint8Array.of(0, 127, 255, 10),
    sameSubject,
    sameSubject,
  ])
  const replies = await run(file)
  expect(replies[0]).toEqual({ kind: "converting", percent: 0 })
  const result = replies.at(-1)
  expect(result?.kind).toBe("ready")
  if (result?.kind !== "ready") throw new Error("expected ZIP")
  expect(result.count).toBe(5)
  const zip = new ZipReader(new BlobReader(result.zip))
  try {
    const files = await zip.getEntries()
    expect(files.map((entry) => entry.filename)).toEqual([
      "1 - Coastal trail survey.eml",
      "2 - Trail survey follow-up.eml",
      "3.eml",
      "4 - Trail survey follow-up_ July _ August.eml",
      "5 - Trail survey follow-up_ July _ August.eml",
    ])
    const [first, , third] = files
    if (!first || first.directory || !third || third.directory)
      throw new Error("expected EML files")
    const bytes = await first.getData(new Uint8ArrayWriter())
    const eml = new TextDecoder().decode(bytes)
    expect(eml).toMatch(/^Date: Tue, 16 Jun 2026/)
    expect(eml).toContain('filename="survey-stops.txt"')
    expect(eml).toContain("2. Boardwalk overlook")
    const binary = await third.getData(new Uint8ArrayWriter())
    expect(new TextDecoder().decode(binary)).toContain("\nFrom a quoted line\n")
    expect(binary.slice(-4)).toEqual(Uint8Array.of(0, 127, 255, 10))
  } finally {
    await zip.close()
  }
})

test("distinguishes unsupported input from a failed read", async () => {
  expect(await run(new Blob(["Not an MBOX"]))).toEqual([{ kind: "invalid" }])
  const unreadable = new Blob()
  unreadable.stream = () => {
    throw new Error("read failed")
  }
  expect(await run(unreadable)).toEqual([{ kind: "failed" }])
})
