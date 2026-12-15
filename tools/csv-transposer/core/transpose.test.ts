import { expect, test } from "vitest"
import { transpose } from "./transpose"

async function convert(source: string | File, separator = "") {
  const result = await transpose({ source, separator })
  if (result.kind !== "success") throw new Error(result.kind)
  return result
}

test("moves headings, quoted fields and duplicate labels without inferring types", async () => {
  const source =
    'id,city,city\r\n001,"A, B","two\nlines"\r\n000,"a ""quote""",例\r\n'
  const { rows, blob } = await convert(source)
  expect(rows).toEqual([
    ["id", "001", "000"],
    ["city", "A, B", 'a "quote"'],
    ["city", "two\nlines", "例"],
  ])
  const again = await convert(await blob.text())
  expect(await again.blob.text()).toEqual(source)
})

test("pads the full width, including physical blank rows and trailing empty cells", async () => {
  const { rows, blob } = await convert("a,b\n\nx,y,z\n1,", ",")
  expect(rows).toEqual([
    ["a", "", "x", "1"],
    ["b", "", "y", ""],
    ["", "", "z", ""],
  ])
  expect(await blob.text()).toBe("a,,x,1\nb,,y,\n,,z,")
})

test("a single row with an empty value becomes a single column and back", async () => {
  const { blob } = await convert("a;;b;")
  expect(await blob.text()).toBe('a\n""\nb\n""')
  expect((await convert(await blob.text(), ";")).rows).toEqual([
    ["a", "", "b", ""],
  ])
})

test("respects an explicit separator and the TSV file extension", async () => {
  const source = "a,b\t1,2\nc,d\t3,4"
  const tsv = await convert(new File([source], "test.tsv"))
  expect(tsv.delimiter).toBe("\t")
  expect(tsv.blob.type).toContain("text/tab-separated-values")
  expect(tsv.rows).toEqual([
    ["a,b", "c,d"],
    ["1,2", "3,4"],
  ])
  expect((await convert(source)).rows).toEqual(tsv.rows)
  expect((await convert('a,"b\tc"\n1,2')).rows).toEqual([
    ["a", "1"],
    ["b\tc", "2"],
  ])
  expect((await convert(source, "\t")).rows).toEqual(tsv.rows)
  expect((await convert(source, ",")).rows).toHaveLength(3)
})

test("retains a UTF-16 BOM, delimiter directive and line endings", async () => {
  const encode = (s: string) =>
    new Uint8Array(
      Array.from("\ufeff" + s).flatMap((ch) => [
        ch.charCodeAt(0) & 255,
        ch.charCodeAt(0) >> 8,
      ])
    )
  const file = new File([encode("sep=|\r\nA|B\r\n清|003\r\n")], "costs.csv")
  const { blob } = await convert(file)
  expect(new Uint8Array(await blob.arrayBuffer())).toEqual(
    encode("sep=|\r\nA|清\r\nB|003\r\n")
  )
})

test("keeps formula-like field text intact in downloads", async () => {
  const result = await convert("A,B\n=1+1,-2\n@name,+3")
  expect(await result.blob.text()).toBe("A,=1+1,@name\nB,-2,+3")
})

test("reports empty, malformed and oversized inputs without padding sparse tables", async () => {
  for (const source of ["", " \n,\n", '""']) {
    expect(await transpose({ source, separator: "," })).toEqual({
      kind: "noData",
    })
  }
  for (const source of [
    '"missing,end',
    new File([new Uint8Array([255])], "bad.csv"),
  ]) {
    expect(await transpose({ source, separator: "," })).toEqual({
      kind: "invalid",
    })
  }
  const source = "x,".repeat(1000) + "1\n" + "2\n".repeat(999)
  expect(await transpose({ source, separator: "," })).toEqual({
    kind: "tooLarge",
    limit: 1_000_000,
  })
})

test.each([",", ";", "|", "\t"])(
  "auto-detects %j next to quoted fields and preserves literal sep= rows",
  async (sep) => {
    const source =
      ['"sEp="', "Paris", '"1,20"'].join(sep) +
      "\n" +
      ["", "London", '"1,25"'].join(sep)
    const expected = [
      ["sEp=", ""],
      ["Paris", "London"],
      ["1,20", "1,25"],
    ]
    for (const input of [source, new File([source], "prices.csv")]) {
      const result = await convert(input)
      expect(result.delimiter).toBe(sep)
      expect(result.rows).toEqual(expected)
      expect((await convert(await result.blob.text())).rows).toEqual([
        ["sEp=", "Paris", "1,20"],
        ["", "London", "1,25"],
      ])
    }
  }
)

test("does not count punctuation inside quoted prices or lists when guessing the separator", async () => {
  expect((await convert('Paris;"1,20"\nLondon;"1,25"')).rows).toEqual([
    ["Paris", "London"],
    ["1,20", "1,25"],
  ])
  expect((await convert('1,"A;B;C"\n2,"X;Y;Z"')).rows).toEqual([
    ["1", "2"],
    ["A;B;C", "X;Y;Z"],
  ])
})
