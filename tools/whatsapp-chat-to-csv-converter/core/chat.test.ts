// @vitest-environment node
import { createZip } from "@workspace/archive/write-zip"
import { expect, test } from "vitest"
import { convert } from "./chat"
const run = (file: File) => convert({ file, order: "monthFirst" })
const file = (text: string) => new File([text], "chat.txt")
async function zip(path: string, data: File) {
  const blob = await createZip(
    [{ path, file: data }],
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([blob], "export.zip")
}
test("preserves local times, Unicode, multiline messages and notices in zipped transcripts", async () => {
  const result = await run(
    await zip(
      "folder/_chat.txt",
      file(
        '[14/05/2026, 9:30:02 PM] Alex: Hello, "Sam"\n🌻\n[14/05/2026, 21:40:00] Sam joined'
      )
    )
  )
  if ("error" in result) throw Error(result.error)
  expect(result.order).toBeUndefined()
  expect(result.preview).toEqual([
    ["2026-05-14", "21:30:02", "Alex", 'Hello, "Sam"\n🌻'],
    ["2026-05-14", "21:40:00", "", "Sam joined"],
  ])
  expect(await result.file.text()).toBe(
    'Date,Time,Sender,Message\r\n2026-05-14,21:30:02,Alex,"Hello, ""Sam""\n🌻"\r\n2026-05-14,21:40:00,,Sam joined\r\n'
  )
})
test("escapes spreadsheet formulas even at batch boundaries and only shortens previews", async () => {
  const text = "a".repeat(510) + "🌻".repeat(5)
  const lines = Array(1999).fill("2026-02-14, 09:05 - +123: =1+2")
  lines[0] = "2026-02-14, 08:00 - Alex: " + text
  lines[999] = "2026-02-14, 09:05 - Sam: \u200b＠test;=4"
  const result = await run(file(lines.join("\n")))
  if ("error" in result) throw Error(result.error)
  expect(result.preview).toHaveLength(10)
  expect(result.preview[0]![3]).toBe("a".repeat(510) + "…")
  const csv = await result.file.text()
  expect(csv).toContain(text)
  expect(csv).toContain("'\u200b＠test;'=4")
  expect(csv.match(/'\+123/g)).toHaveLength(1997)
  expect(csv.match(/'=1\+2/g)).toHaveLength(1997)
  expect(csv.trim().split("\r\n")).toHaveLength(2000)
})
test("distinguishes missing, unreadable, oversized and unrelated transcripts", async () => {
  expect(await run(await zip("photo.jpg", file("")))).toEqual({
    error: "noTranscript",
  })
  expect(await run(new File(["broken"], "chat.zip"))).toEqual({
    error: "readError",
  })
  expect(await run(file("Shopping list"))).toEqual({ error: "unrecognized" })
  const large = new File([new Uint8Array(16 * 1024 * 1024 + 1)], "chat.txt")
  expect(await run(large)).toEqual({ error: "large" })
  expect(await run(await zip("chat.txt", large))).toEqual({ error: "large" })
})
