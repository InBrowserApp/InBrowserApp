import { expect, it } from "vitest"
import { pngDownloadName } from "./filename"

it("uses the submission extension without losing the input stem", () => {
  expect(pngDownloadName("my.sticker.apng", true)).toBe(
    "my.sticker-compressed.png"
  )
  expect(pngDownloadName("my sticker", false)).toBe("my sticker.png")
  expect(pngDownloadName(".apng", false)).toBe("animation.png")
})
