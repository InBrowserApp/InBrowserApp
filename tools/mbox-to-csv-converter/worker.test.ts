import { readCsvRows } from "@workspace/record-csv"
import { afterEach, expect, test, vi } from "vitest"
import type { Reply } from "./worker"
import { sampleMailbox } from "./sample"

async function run(file: Blob) {
  const worker = {
    postMessage: vi.fn<(reply: Reply) => void>(),
    onmessage: async (_event: { data: Blob }) => {},
  }
  vi.stubGlobal("self", worker)
  vi.resetModules()
  await import("./worker")
  await worker.onmessage({ data: file })
  expect(worker.postMessage).toHaveBeenCalledTimes(1)
  return worker.postMessage.mock.calls[0]![0]
}

afterEach(() => {
  vi.unstubAllGlobals()
})

test("keeps multiple recipients together and excludes the body", async () => {
  const result = await run(sampleMailbox())
  if (result.kind !== "ready") throw new Error("expected CSV")
  expect(result.headersTruncated).toBe(false)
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
  const result = await run(new Blob([message.repeat(11)]))
  if (result.kind !== "ready") throw new Error("expected CSV")
  expect(result.preview).toHaveLength(10)
  expect(result.count).toBe(11)
  expect(result.preview[0]).toEqual(["", "", "", "'=2+3 ;'@other", ""])
  expect((await result.csv.text()).trim().split("\r\n")).toHaveLength(12)
})

test("distinguishes unrecognized mail from read errors", async () => {
  expect(await run(new Blob(["Subject: single EML"]))).toEqual({
    kind: "invalid",
  })
  const broken = new Blob(["From "])
  broken.stream = () => {
    throw new Error("read failed")
  }
  expect(await run(broken)).toEqual({ kind: "failed" })
})

test("rejects a stored ZIP instead of exporting a partial mailbox", async () => {
  expect(await run(new Blob(["PK\x03\x04", sampleMailbox()]))).toEqual({
    kind: "invalid",
  })
})

test("retains the first message after a UTF-8 BOM and blank lines", async () => {
  expect(await run(new Blob(["\uFEFF\r\n", sampleMailbox()]))).toMatchObject({
    kind: "ready",
    count: 2,
  })
})

test("refuses a partial index if the first envelope is unrecognized", async () => {
  expect(
    await run(
      new Blob(["From malformed\nSubject: Missed\n\n", sampleMailbox()])
    )
  ).toEqual({ kind: "invalid" })
})

test("bounds preview cells without losing headers at CSV batch boundaries", async () => {
  const subject = "長".repeat(511) + "🌏"
  const records = Array.from(
    { length: 2001 },
    (_, i) => `From user@example.test Mon Jun 15 10:00:00 2026
Subject: ${i === 0 ? subject : i === 1000 ? "=1+1; @x" : i}
Message-ID: <${i}@example.test>

private body
`
  )
  const reply = await run(new File(records, "Inbox"))
  if (reply.kind !== "ready") throw new Error("expected CSV")
  expect(reply.count).toBe(records.length)
  expect(reply.preview).toHaveLength(10)
  expect(reply.preview[0]![3]).toBe("長".repeat(511) + "…")
  const rows = readCsvRows(await reply.csv.text())
  expect(rows).toHaveLength(2002)
  expect(rows[1]![3]).toBe(subject)
  expect(rows[1001]![3]).toBe("'=1+1;' @x")
  expect(rows.slice(1).map((row) => row[4])).toEqual(
    records.map((_, i) => `<${i}@example.test>`)
  )
})

test("reports oversized headers outside the preview", async () => {
  const long = `From lee@example.test Mon Jun 15 10:00:00 2026
From: lee@example.test
${"X-Info: " + "z".repeat(65536)}
Subject: Out of reach

Body
`
  const result = await run(new Blob([...Array(5).fill(sampleMailbox()), long]))
  expect(result).toMatchObject({
    kind: "ready",
    count: 11,
    headersTruncated: true,
  })
})

test("keeps a row for an oversized first field and resumes at the next message", async () => {
  const oversized =
    "From - Mon Jun 15 10:00:00 2026\nX-Long: " +
    "x".repeat(65536) +
    "\nSubject: late\n\n"
  const reply = await run(
    new Blob([sampleMailbox(), oversized, sampleMailbox()])
  )
  expect(reply).toMatchObject({
    kind: "ready",
    count: 5,
    headersTruncated: true,
  })
  if (reply.kind !== "ready") throw new Error(reply.kind)
  expect(reply.preview[2]).toEqual(["", "", "", "", ""])
  expect(reply.preview[3]![3]).toBe("Museum visit, June 20")
})
