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

test("keeps multiple recipients together and excludes the body", async () => {
  const [result] = await run(sampleMailbox())
  if (result?.kind !== "ready") throw new Error("expected CSV")
  expect(result.count).toBe(2)
  expect(result.preview[0]).toEqual([
    "Mon, 15 Jun 2026 10:00:00 +0200",
    "Lee <lee@example.test>",
    "Ari <ari@example.test>, Tess <tess@example.test>",
    "Museum visit, June 20",
    "<visit@example.test>",
  ])
  expect(await result.csv.text()).not.toContain("Meet at the entrance")
})

test("decodes and guards subjects, retaining rows beyond the preview", async () => {
  const message = `From lee@example.test Mon Jun 15 10:00:00 2026
Subject: =?UTF-8?Q?=3D2=2B3?=
  ;@other

>From lee@example.test Mon Jun 15 10:00:00 2026
`
  const [result] = await run(new Blob([message.repeat(11)]))
  if (result?.kind !== "ready") throw new Error("expected CSV")
  expect(result.preview).toHaveLength(10)
  expect(result.count).toBe(11)
  expect(result.preview[0]).toEqual(["", "", "", "'=2+3 ;'@other", ""])
  expect((await result.csv.text()).trim().split("\r\n")).toHaveLength(12)
})

test("distinguishes unrecognized mail from read errors", async () => {
  expect(await run(new Blob(["Subject: single EML"]))).toEqual([
    { kind: "invalid" },
  ])
  const broken = new Blob(["From "])
  broken.stream = () => {
    throw new Error("read failed")
  }
  expect(await run(broken)).toEqual([{ kind: "failed" }])
})

test("rejects a stored ZIP instead of exporting a partial mailbox", async () => {
  expect(await run(new Blob(["PK\x03\x04", sampleMailbox()]))).toEqual([
    { kind: "invalid" },
  ])
})
