// @vitest-environment node
import { expect, test } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { convert } from "./history"

test("rejects corrupted history even when the damaged JSON still parses", async () => {
  const path = "StreamingHistory_music_0.json"
  const play = {
    endTime: "2024-02-29 09:30",
    msPlayed: 45000,
    trackName: "Morning",
  }
  const zip = await createZip(
    [{ path, file: new File([JSON.stringify([play])], path) }],
    0,
    new AbortController().signal,
    () => {}
  )
  // Change one digit in the stored entry without changing its length.
  const bytes = new Uint8Array(await zip.arrayBuffer())
  const offset = new TextDecoder("latin1").decode(bytes).indexOf("45000")
  expect(offset).toBeGreaterThan(0)
  bytes[offset] = "5".charCodeAt(0)
  await expect(convert([new File([bytes], "history.zip")])).rejects.toThrow(
    "Invalid CRC32"
  )
})
test("rejects oversized archives before opening the ZIP directory", async () => {
  const file = new File([], "history.zip")
  Object.defineProperty(file, "size", { value: 512 * 1024 * 1024 + 1 })
  expect(await convert([file])).toEqual({ error: "large" })
})
