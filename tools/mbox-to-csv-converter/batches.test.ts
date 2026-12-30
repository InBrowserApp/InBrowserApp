import { expect, it, vi } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import type { Reply } from "./worker"

it("bounds preview cells without losing headers at CSV batch boundaries", async () => {
  const subject = "長".repeat(511) + "🌏"
  const records = Array.from(
    { length: 2001 },
    (_, i) => `From user@example.test Mon Jun 15 10:00:00 2026
Subject: ${i === 0 ? subject : i === 1000 ? "=1+1; @x" : i}
Message-ID: <${i}@example.test>

private body
`
  )
  const worker = {
    onmessage: async (_event: MessageEvent<File>) => {},
    postMessage: vi.fn<(reply: Reply) => void>(),
  }
  vi.stubGlobal("self", worker)
  try {
    vi.resetModules()
    await import("./worker")
    await worker.onmessage(
      new MessageEvent("message", { data: new File(records, "Inbox") })
    )
    const reply = worker.postMessage.mock.calls[0]![0]
    if (reply.kind !== "ready") throw new Error(reply.kind)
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
  } finally {
    vi.unstubAllGlobals()
  }
})
