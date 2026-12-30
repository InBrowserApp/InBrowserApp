// @vitest-environment node
import { expect, it } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { readCsvRows } from "@workspace/record-csv"
import { convert } from "./messages"
const msg = { sender_name: "Alex", timestamp_ms: 1704067200000 }
const file = (data: unknown, name = "message_1.json") =>
  new File([JSON.stringify(data)], name)
const run = (...files: File[]) => convert({ files, repair: false })
async function zip(paths: string[]) {
  const blob = await createZip(
    paths.map((path, i) => ({
      path,
      file:
        path.endsWith(".json") && !path.includes("ignore")
          ? file({
              title: "Room " + i,
              messages: [
                {
                  ...msg,
                  photos: [{ uri: "p.jpg" }, null],
                  videos: [{ uri: "v.mp4" }],
                  sticker: { uri: "s.gif" },
                },
              ],
            })
          : new File(["not JSON"], "file"),
    })),
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([blob], "data.zip")
}
it("reads only message parts, including media-only messages, from the ZIP", async () => {
  const a = "your_instagram_activity/messages/inbox/alex_1/message_1.json"
  const r = await run(
    await zip([
      a,
      "ignore.json",
      "__MACOSX/ignore/message_1.json",
      "message_2.json",
      "p.jpg",
    ])
  )
  if ("error" in r) throw Error(r.error)
  expect(r.total).toBe(2)
  expect(readCsvRows(await r.file.text())[1]).toEqual([
    "2024-01-01T00:00:00.000Z",
    "Room 0",
    "Alex",
    "",
    "",
    "",
    "p.jpg\nv.mp4\ns.gif",
    a,
  ])
})
it("rejects ambiguous duplicate ZIP paths", async () => {
  expect(await run(await zip(["message_1.json", " message_1.json"]))).toEqual({
    error: "error",
  })
})
it("preserves normal Unicode and repairs Latin-1 byte strings only on request", async () => {
  const content = Buffer.from("café 😁").toString("latin1")
  const f = file({
    title: "日本語",
    messages: [
      {
        ...msg,
        content,
        share: { share_text: "café", link: "https://example.org" },
      },
    ],
  })
  const original = await run(f)
  const fixed = await convert({ files: [f], repair: true })
  if ("error" in fixed || "error" in original) throw Error()
  expect(original.preview[0]?.[3]).toBe(content)
  expect(readCsvRows(await fixed.file.text())[1]?.slice(1, 6)).toEqual([
    "日本語",
    "Alex",
    "café 😁",
    "café",
    "https://example.org",
  ])
})
it("protects formula prefixes across batches and counts invalid rows", async () => {
  const rows = Array(500).fill({ ...msg, content: "x".repeat(520) })
  const r = await run(
    file({ messages: rows }),
    file(
      {
        thread_path: "chat",
        messages: [null, { ...msg, content: '=1;@test, "Hi"\n☕' }],
      },
      "message_2.json"
    )
  )
  if ("error" in r) throw Error()
  expect(r.skipped).toBe(1)
  expect(r.preview).toHaveLength(10)
  expect(r.preview[0]?.[3]).toHaveLength(512)
  expect(readCsvRows(await r.file.text())[501]).toEqual([
    "2024-01-01T00:00:00.000Z",
    "chat",
    "Alex",
    "'=1;'@test, \"Hi\"\n☕",
    "",
    "",
    "",
    "message_2.json",
  ])
})
it("rejects invalid dates, empty messages, unrelated files and mixed archives", async () => {
  const f = file({
    messages: [
      null,
      {},
      ...["1", -1, 0.5, 9e15].map((timestamp_ms) => ({ ...msg, timestamp_ms })),
    ],
  })
  expect(await run(f)).toEqual({ error: "empty", skipped: 6 })
  for (const files of [
    [],
    [file(null)],
    [file({}, "data.html")],
    [file({}, "data.zip"), f],
  ])
    expect(await run(...files)).toEqual({ error: "error" })
})
it(
  "limits input, expansion, message count and repeated columns",
  { timeout: 30000 },
  async () => {
    const sized = (mib: number) =>
      ({ name: "data.json", size: mib * 1024 * 1024 }) as File
    for (const files of [
      [sized(513)],
      [sized(17)],
      Array(9).fill(sized(16)),
      [file({ messages: Array(250001).fill(null) })],
      [new File(["[".repeat(129) + "]".repeat(129)], "deep.json")],
      [new File(["[" + "{},".repeat(500000) + "0]"], "wide.json")],
      [new File(["[" + "0,".repeat(1000001) + "0]"], "dense.json")],
      [file({ title: '字"'.repeat(50000), messages: Array(540).fill(msg) })],
    ])
      expect(await run(...files)).toEqual({ error: "large" })
  }
)

it("emits a complete final batch exactly once", async () => {
  const r = await run(file({ messages: Array(500).fill(msg) }))
  if ("error" in r) throw Error()
  expect(readCsvRows(await r.file.text())).toHaveLength(501)
})
