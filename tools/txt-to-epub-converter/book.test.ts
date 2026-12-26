// @vitest-environment jsdom
import { BlobReader, TextWriter, ZipReader } from "@zip.js/zip.js"
import { expect, it } from "vitest"
import { createBook, inspect, maxBytes, validLanguage } from "./book"

type Example = { default: { sample: string } }
const examples = import.meta.glob<Example>("./messages/*.json")
it.each(Object.entries(examples))(
  "recognizes the two example chapters in %s",
  async (_, load) => {
    const { sample } = (await load()).default
    const sections = inspect(sample, true)
    expect(sections).toMatchObject([
      { heading: sample.split("\n")[0] },
      { heading: sample.split("\n")[5] },
    ])
  }
)
it("retains front matter, literal text and all chapters in reading order", () => {
  const text = "\tPreface\rChapter IV: Dawn\r\n第五章 海\fChapter 1st"
  expect(inspect(text, true)).toEqual([
    { heading: "", lines: ["Preface"] },
    { heading: "Chapter IV: Dawn", lines: [] },
    { heading: "第五章 海", lines: ["Chapter 1st"] },
  ])
  expect(inspect(text, false)).toEqual([
    {
      heading: "",
      lines: ["Preface", "Chapter IV: Dawn", "第五章 海", "Chapter 1st"],
    },
  ])
  expect(inspect(" \n", true)).toEqual([])
})
it("checks byte, line and section limits before conversion", () => {
  expect(inspect("猫".repeat(maxBytes / 3 + 1), false)).toBe("limit")
  expect(inspect("\n".repeat(50000), true)).toBe("limit")
  expect(inspect("Chapter 1\n".repeat(501), true)).toBe("limit")
  expect(inspect("a\x00", true)).toBe("readError")
  expect(validLanguage("")).toBe(true)
  expect(validLanguage("zh_Hant")).toBe(true)
  expect(validLanguage("en!")).toBe(false)
})
it.each([true, false])(
  "creates a navigable book with literal markup and paragraph boundaries (join %s)",
  async (join) => {
    const sections = inspect(
      "Intro\nChapter 1\n<note> & *words*\nnext\n\n小\n船 🌊",
      true
    )
    if (typeof sections === "string") throw Error(sections)
    const book = await createBook(
      sections,
      { title: "A & B", author: "Me", language: "en_GB" },
      join,
      "Contents",
      new AbortController().signal
    )
    const zip = new ZipReader(new BlobReader(book))
    const files = new Map<string, Document>()
    try {
      for (const entry of await zip.getEntries()) {
        if (!entry.directory && /\.(xhtml|opf)$/.test(entry.filename))
          files.set(
            entry.filename,
            new DOMParser().parseFromString(
              await entry.getData(new TextWriter()),
              "application/xml"
            )
          )
      }
    } finally {
      await zip.close()
    }
    expect(
      files.get("EPUB/package.opf")!.getElementsByTagNameNS("*", "language")[0]
        ?.textContent
    ).toBe("en-GB")
    expect(
      Array.from(
        files.get("EPUB/nav.xhtml")!.querySelectorAll("a"),
        (a) => a.textContent
      )
    ).toEqual(["A & B", "Chapter 1"])
    const chapter = files.get("EPUB/chapter-2.xhtml")!
    expect(chapter.querySelectorAll("br")).toHaveLength(join ? 0 : 2)
    expect(
      Array.from(chapter.querySelectorAll("p"), (p) => p.textContent)
    ).toEqual([
      join ? "<note> & *words* next" : "<note> & *words*next",
      "小船 🌊",
    ])
  }
)
