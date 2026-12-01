import { strFromU8, unzipSync } from "fflate"
import { expect, it } from "vitest"
import { createFrameArchive, frameFilename } from "./archive"

it("builds sortable names at the animation's frame count", () => {
  expect(frameFilename(0, 4)).toBe("frame-001.png")
  expect(frameFilename(9, 2314)).toBe("frame-0010.png")
})

it("writes numbered frames and their timings to a ZIP", async () => {
  const archive = createFrameArchive(2)
  await archive.addFrame(0, 40, new Blob(["first"]))
  await archive.addFrame(1, 125, new Blob(["second"]))
  const blob = archive.finish()
  const entries = unzipSync(new Uint8Array(await blob.arrayBuffer()))
  expect(blob.type).toBe("application/zip")
  expect(strFromU8(entries["frame-001.png"]!)).toBe("first")
  expect(strFromU8(entries["frame-002.png"]!)).toBe("second")
  expect(strFromU8(entries["timing.csv"]!)).toBe(
    "filename,duration_ms\nframe-001.png,40\nframe-002.png,125\n"
  )
  expect(() => archive.finish()).toThrow(/stream finish/)
})
