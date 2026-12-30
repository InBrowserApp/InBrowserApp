// @vitest-environment node
import { createZip } from "@workspace/archive/write-zip"
import { expect, test } from "vitest"
import { analyze } from "./chat"

const run = (file: File) => analyze({ file, order: "monthFirst" })
const file = (text: string) => new File([text], "chat.txt")
test("counts messages, not lines or notices, and breaks date ties chronologically", async () => {
  const transcript = file(`[14/05/2026, 9:30:02 PM] Alex: private
continuation
[14/05/2026, 21:35] Sam joined
[14/05/2026, 21:40] Sam: private
[30/04/2026, 12:04 AM] Alex: private
[30/04/2026, 1:15 PM] Alex: private`)
  const zip = await createZip(
    [{ path: "_chat.txt", file: transcript }],
    0,
    new AbortController().signal,
    () => {}
  )
  const result = await run(new File([zip], "chat.zip"))
  expect(result).toEqual({
    order: undefined,
    total: 4,
    notices: 1,
    days: 2,
    peak: ["2026-04-30", 2],
    senders: [
      ["Alex", 3],
      ["Sam", 1],
    ],
    months: [
      ["2026-05", 2],
      ["2026-04", 2],
    ],
    hours: [
      ["21", 2],
      ["00", 1],
      ["13", 1],
    ],
  })
})
test("handles notice-only and invalid exports", async () => {
  expect(await run(file("2026-02-14, 09:05 - Sam joined"))).toEqual({
    error: "onlyNotices",
  })
  expect(await run(file("unrelated"))).toEqual({ error: "unrecognized" })
  expect(await run(new File(["bad"], "broken.zip"))).toEqual({
    error: "readError",
  })
  expect(
    await run(new File([new Uint8Array(16 * 1024 * 1024 + 1)], "large.txt"))
  ).toEqual({ error: "large" })
})

test("groups names with directional marks and ignores empty sender labels", async () => {
  const result = await run(
    file(
      "[14/05/2026, 09:00] Alex: hello\n[14/05/2026, 09:01] Alex\u200e: again\n[14/05/2026, 09:02] \u200e : joined"
    )
  )
  expect(result).toMatchObject({ total: 2, notices: 1, senders: [["Alex", 2]] })
})
