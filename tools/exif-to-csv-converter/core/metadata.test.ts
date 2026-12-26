import { expect, test } from "vitest"
import { readPhoto } from "./metadata"

test("reads camera time, signed GPS and 32-bit ISO from an EXIF directory", async () => {
  // Pillow-generated TIFF with ISO=65535, SensitivityType=3, ISOSpeed=102400.
  const encoded =
    "TU0AKgAAAAgAAodpAAQAAAABAAAAJoglAAQAAAABAAAAhAAAAAAABYKaAAUAAAABAAAAaIgn" +
    "AAMAAAAB//8AAIgwAAMAAAABAAMAAIgzAAQAAAABAAGQAJADAAIAAAAUAAAAcAAAAAAAAAAB" +
    "AAAA+jIwMjU6MDQ6MTIgMTY6MzA6MDAAAAQAAQACAAAAAlMAAAAAAgAFAAAAAwAAALoAAwAC" +
    "AAAAAlcAAAAABAAFAAAAAwAAANIAAAAAAAAAIQAAAAEAAAAzAAAAAQAAAB4AAAABAAAARgAA" +
    "AAEAAAAPAAAAAQAAAAAAAAAB"
  const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0))
  const result = await readPhoto(new File([bytes], "night.tiff"))
  expect(result).toMatchObject({
    status: "found",
    captured: "2025-04-12 16:30:00",
    exposure: 0.004,
    ISO: 102400,
    longitude: -70.25,
  })
  expect(result.latitude).toBeCloseTo(-33.85833333, 7)
})
