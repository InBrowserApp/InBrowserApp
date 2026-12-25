import { expect, test, vi } from "vitest"
import { Tokenizer } from "marked"
import { convert } from "./convert"
const parse = (source: string, index = 0) => convert({ source, index })
test("exports plain labels and quoted UTF-8 text, excluding alignment", () => {
  const result = parse(
    '\uFEFF| **Item** | Note |\r\n|---|---:|\r\n| [Tea, green](https://example.org) | "A" &amp; B<br>東京 |\r\n| A \\| B | `x\\|y` |'
  )
  expect(result.labels).toEqual(["Item · Note"])
  expect(result.data?.csv).toBe(
    '"Item","Note"\r\n"Tea, green","""A"" & B\n東京"\r\n"A | B","x|y"'
  )
})
test("finds tables among prose and blockquotes, excluding fenced code", () => {
  const table = "Item | Price\n--- | ---\nA | 3"
  const doc =
    "~~~md\n" +
    table +
    "\n~~~\n\n" +
    table +
    "\n\n> Team | Rank\n> --- | ---\n> B | 7"
  expect(parse(doc, 1).data?.preview).toEqual([
    ["Team", "Rank"],
    ["B", "7"],
  ])
  expect(parse(doc, 9).data?.preview[1]).toEqual(["A", "3"])
  expect(parse("~~~\n" + table + "\n~~~").error).toBe("none")
})
test("pads missing cells and protects formulas after interpreting markup", () => {
  const data = parse(
    "| A | B |\n|---|---|\n| **=1+2** | -2.5 |\n| &#64;SUM(A1) |"
  ).data
  expect(data?.protected).toBe(true)
  expect(data?.preview.slice(1)).toEqual([
    ["'=1+2", "-2.5"],
    ["'@SUM(A1)", ""],
  ])
})
test("previews only ten rows without truncating CSV exports", () => {
  const source = "| Head |\n| --- |\n"
  expect(parse(source.trimEnd()).data?.rows).toBe(1)
  expect(parse("Title\n---").error).toBe("none")
  const result = parse(source + "| sample |\n".repeat(25))
  expect(result.data?.preview).toHaveLength(10)
  expect(result.data?.csv.split("\r\n")).toHaveLength(26)
  expect(parse((source + "\n").repeat(51)).error).toBe("large")
})
test("bounds expansion of wide sparse tables", () => {
  const wide = (columns: number) =>
    "| h ".repeat(columns) + "|\n" + "|---".repeat(columns) + "|\n"
  expect(parse(wide(201)).error).toBe("grid")
  expect(parse(wide(200) + "| a |\n".repeat(250)).error).toBe("grid")
  expect(parse(wide(200)).data?.columns).toBe(200)
})

test("limits padded cells across the document and resets the budget for each conversion", () => {
  const sparse =
    "|h".repeat(200) +
    "|\n" +
    "|---".repeat(200) +
    "|\n" +
    "|a|\n".repeat(125) +
    "\n"
  expect(parse(sparse.repeat(2)).error).toBe("grid")
  expect(parse(sparse).data?.rows).toBe(126)
})

test("ignores mismatched separators and strips inline tags while preserving literal text", () => {
  expect(parse("A | B\n--- | --- | ---").error).toBe("none")
  expect(
    parse("A | B\n--- | ---\n<i>Tea</i> \\* | `&amp;`").data?.preview[1]
  ).toEqual(["Tea *", "&amp;"])
})

test("does not report unexpected parsing failures as grid limits", () => {
  const table = vi
    .spyOn(Tokenizer.prototype, "table")
    .mockImplementationOnce(() => {
      throw new Error("parse failed")
    })
  try {
    expect(() => parse("A | B\n--- | ---")).toThrow("parse failed")
  } finally {
    table.mockRestore()
  }
})
