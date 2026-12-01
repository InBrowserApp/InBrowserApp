// @vitest-environment node
import { createHash } from "node:crypto"

import { describe, expect, it, vi } from "vitest"

import { hashFile, parseChecksum } from "./checksum"

const SHA256 = createHash("sha256").update("hello").digest("hex")
const OTHER = "f".repeat(64)
const MD5 = createHash("md5").update("hello").digest("hex")

describe("parseChecksum", () => {
  it.each([
    [`  ${SHA256.toUpperCase()}  `, "SHA-256", SHA256],
    [`SHA-256 (original.zip) = ${SHA256}\r\n`, "SHA-256", SHA256],
    [`${SHA256} *original.zip`, "SHA-256", SHA256],
    [`${SHA256} original.zip`, "SHA-256", SHA256],
    [`MD5 (release.zip) = ${MD5}`, "MD5", MD5],
  ])("recognizes the digest in %s", (text, algorithm, hex) => {
    expect(parseChecksum(text, "renamed.zip")).toMatchObject({ algorithm, hex })
  })

  it("looks for the selected filename in a list with relative paths and comments", () => {
    expect(
      parseChecksum(
        `# Checksums\r\n${OTHER} *other.zip\r\n${SHA256}  output/builds/release.zip\r\n${SHA256}  release.zip\r\n`,
        "release.zip"
      )
    ).toMatchObject({ algorithm: "SHA-256", hex: SHA256 })
  })

  it("handles escaped, starred, and trailing-space filenames", () => {
    const list = `\\${SHA256}  name\\nwith\\r\\\\breaks\n${SHA256}  *filename.zip \n${OTHER}  other.zip`
    expect(parseChecksum(list, "name\nwith\r\\breaks")).toMatchObject({
      hex: SHA256,
    })
    expect(parseChecksum(list, "*filename.zip ")).toMatchObject({ hex: SHA256 })
  })

  it("finds an escaped GNU tagged checksum entry", () => {
    const list = `\\SHA256 (with\\\\backslash) = ${SHA256}\n${OTHER}  other.zip`
    expect(parseChecksum(list, "with\\backslash")).toMatchObject({
      hex: SHA256,
    })
  })

  it("asks for a single line when there is no unambiguous match", () => {
    const list = `${OTHER}  first/release.zip\nSHA256 (second/release.zip) = ${SHA256}\n${MD5}`
    expect(parseChecksum(list, "release.zip")).toBe("ambiguousEntry")
    expect(parseChecksum(list, "missing.zip")).toBe("missingEntry")
  })

  it.each([
    "",
    "nothing usable\n# comment\n",
    "zzzz",
    "abcd",
    `SHA512 (release.zip) = ${SHA256}`,
  ])("rejects invalid or unsupported input %s", (text) => {
    expect(parseChecksum(text, "release.zip")).toBe("invalidChecksum")
  })

  it("skips invalid lines in a list", () => {
    expect(
      parseChecksum(`unrelated prose\n${SHA256}  file.bin`, "file.bin")
    ).toMatchObject({ hex: SHA256 })
  })
})

describe("hashFile", () => {
  it.each(["MD5", "SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const)(
    "calculates %s from the file bytes",
    async (algorithm) => {
      const input = new Uint8Array(2 * 1024 * 1024 + 100)
      input[0] = 254
      input[input.length - 1] = 129
      const expected = createHash(algorithm.replace("-", "").toLowerCase())
        .update(input)
        .digest("hex")
      const progress = vi.fn()
      await expect(
        hashFile(
          new Blob([input]),
          algorithm,
          new AbortController().signal,
          progress
        )
      ).resolves.toBe(expected)
      expect(progress.mock.calls).toEqual([[99], [100]])
    }
  )

  it("calculates an empty file digest", async () => {
    await expect(
      hashFile(new Blob(), "SHA-256", new AbortController().signal, vi.fn())
    ).resolves.toBe(createHash("sha256").digest("hex"))
  })

  it("reports only new whole percentages", async () => {
    // A virtual file crosses more chunk boundaries than reported percentages.
    const file = new Blob()
    Object.defineProperty(file, "size", { value: 105 * 2 * 1024 * 1024 })
    const progress = vi.fn()
    await hashFile(file, "SHA-256", new AbortController().signal, progress)
    expect(progress).toHaveBeenCalledTimes(100)
    expect(progress).toHaveBeenLastCalledWith(100)
  })

  it("stops after cancellation", async () => {
    const controller = new AbortController()
    const file = new Blob(["hello"])
    vi.spyOn(file, "slice").mockImplementation(() => {
      controller.abort()
      return new Blob(["hello"])
    })
    await expect(
      hashFile(file, "SHA-256", controller.signal, vi.fn())
    ).rejects.toMatchObject({ name: "AbortError" })
  })
})
