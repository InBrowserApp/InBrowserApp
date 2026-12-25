import { expect, test } from "vitest"
import { webpExif } from "./photo"
test("reads bare and prefixed EXIF after a padded odd-sized WebP chunk", () => {
  const encode = new TextEncoder()
  const header = "RIFF....WEBPJUNK\x01\0\0\0a\0EXIF"
  for (const prefix of ["", "Exif\0\0"]) {
    const data = encode.encode(
      header +
        String.fromCharCode(4 + prefix.length) +
        "\0\0\0" +
        prefix +
        "II*\0"
    )
    expect(webpExif(data.buffer)).toEqual(encode.encode("II*\0").buffer)
    expect(webpExif(data.buffer.slice(0, -1))).toBeUndefined()
  }
  expect(webpExif(encode.encode("RIFF....WEBP").buffer)).toBeUndefined()
})
