// @vitest-environment node
import { createZip } from "@workspace/archive/write-zip"
import { BlobReader, TextWriter, ZipReader } from "@zip.js/zip.js"
import { describe, expect, it } from "vitest"

import { parseStartNumber, previewRenames, type Rule } from "./rename"

const files = (...names: string[]) =>
  names.map((name) => new File([name], name))
const replace = (find: string, replacement: string): Rule => ({
  mode: "replace",
  find,
  replacement,
})

describe("previewRenames", () => {
  it("replaces all exact matches and treats replacement text literally", () => {
    const rows = previewRenames(
      files("IMG_IMG_1.jpg", "Img_1.jpg", ".env"),
      replace("IMG_", "$&-"),
      true,
      "en"
    )
    expect(rows.map(({ name }) => name)).toEqual([
      "$&-$&-1.jpg",
      "Img_1.jpg",
      ".env",
    ])
  })

  it("keeps the last extension when adding text, with an option to rename the full name", () => {
    const input = files("draft.tar.gz", ".gitignore", "README")
    const rule: Rule = { mode: "affix", prefix: "new-", suffix: "-reviewed" }
    expect(
      previewRenames(input, rule, true, "en").map(({ name }) => name)
    ).toEqual([
      "new-draft.tar-reviewed.gz",
      "new-.gitignore-reviewed",
      "new-README-reviewed",
    ])
    expect(
      previewRenames(input, replace(".gz", ".zip"), false, "en")[0]!.name
    ).toBe("draft.tar.zip")
    expect(
      previewRenames(input, replace("", "unapplied"), true, "en").map(
        ({ name }) => name
      )
    ).toEqual(input.map((file) => file.name))
  })

  it("numbers in natural filename order with consistent padding", () => {
    const input = files("photo-10.jpg", "photo-2.jpg", "photo-1.gif")
    const rows = previewRenames(
      input,
      { mode: "number", prefix: "trip-", start: 98 },
      true,
      "en"
    )
    expect(rows.map(({ name, file }) => [file.name, name])).toEqual([
      ["photo-1.gif", "trip-098.gif"],
      ["photo-2.jpg", "trip-099.jpg"],
      ["photo-10.jpg", "trip-100.jpg"],
    ])
    expect(
      previewRenames(
        input,
        { mode: "number", prefix: "", start: 0 },
        false,
        "en"
      )[0]!.name
    ).toBe("00")
  })

  it("marks invalid names and treats composed/case differences as conflicting", () => {
    const rows = previewRenames(
      files(
        "#A.txt",
        "a.TXT",
        "#e\u0301.txt",
        "é.TXT",
        "#",
        "#CON.txt",
        "#end.",
        "#" + "é".repeat(130)
      ),
      replace("#", ""),
      false,
      "en"
    )
    expect(rows.map(({ error }) => error)).toEqual([
      "duplicateName",
      "duplicateName",
      "duplicateName",
      "duplicateName",
      "invalidName",
      "invalidName",
      "invalidName",
      "invalidName",
    ])
    const path = previewRenames(
      files("file.txt"),
      replace("file", "../outside"),
      true,
      "en"
    )
    expect(path[0]!.error).toBe("invalidName")
  })

  it("compares uppercase filename forms without expanding into multiple letters", () => {
    const rows = previewRenames(
      files("#σ.jpg", "ς.jpg", "ß.jpg", "SS.jpg"),
      replace("#", ""),
      true,
      "en"
    )
    expect(rows.map(({ error }) => error)).toEqual([
      "duplicateName",
      "duplicateName",
      null,
      null,
    ])
  })

  it("round trips exact file bytes under the previewed names", async () => {
    const input = files("IMG_020.txt", "IMG_033.txt")
    const rows = previewRenames(input, replace("IMG_", "Trip_"), true, "en")
    const archive = await createZip(
      rows.map(({ file, name }) => ({ file, path: name })),
      0,
      new AbortController().signal,
      () => {}
    )
    const reader = new ZipReader(new BlobReader(archive))
    const entries = await reader.getEntries()
    expect(entries.map((entry) => entry.filename)).toEqual([
      "Trip_020.txt",
      "Trip_033.txt",
    ])
    const filesInZip = entries.filter((entry) => !entry.directory)
    expect(
      await Promise.all(
        filesInZip.map((entry) => entry.getData(new TextWriter()))
      )
    ).toEqual(input.map((file) => file.name))
    await reader.close()
  })
})

describe("parseStartNumber", () => {
  it.each([
    ["", 4, null],
    [" ", 4, null],
    ["0", 0, 0],
    ["1", 7, 1],
    ["-1", 1, null],
    ["1.5", 1, null],
    ["not a number", 1, null],
    ["9007199254740991", 1, 9007199254740991],
    ["9007199254740991", 2, null],
  ])("handles start %s for a batch of %s", (value, count, expected) => {
    expect(parseStartNumber(value, count)).toBe(expected)
  })
})
