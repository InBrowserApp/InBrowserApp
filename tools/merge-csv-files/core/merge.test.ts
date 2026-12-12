import { describe, expect, test } from "vitest"
import { readCsv } from "@workspace/record-csv/table"
import { mergeTables, readTable } from "./merge"

async function table(text: string, name = "monthly.csv") {
  const result = await readTable(new File([text], name))
  if ("kind" in result) throw new Error(result.kind)
  return result
}

describe("stacking CSV files", () => {
  test("aligns fields by trimmed, case-sensitive name and keeps quoted text and duplicate rows", async () => {
    const first = await table(
      ' ID ,note\r\n001,"East, ""A""\r\nWest"\r\n\r\n002,last\r\n002,last\r\n'
    )
    const second = await table(
      "note\tID\tid\n  text  \t003\t=-1\nshort\t004",
      "b.tsv"
    )
    const merged = mergeTables([first, second], false)
    expect(merged.missing).toBe(true)
    expect(merged.headers).toEqual(["ID", "note", "id"])
    expect(merged.total).toBe(5)
    expect(merged.preview).toEqual([
      ["001", 'East, "A"\r\nWest', ""],
      ["002", "last", ""],
      ["002", "last", ""],
      ["003", "  text  ", "=-1"],
      ["004", "short", ""],
    ])
    const bytes = new Uint8Array(await merged.output.arrayBuffer())
    expect(readCsv(bytes, "merged.csv").rows).toEqual([
      merged.headers,
      ...merged.preview,
    ])
    expect(Array.from(bytes.slice(0, 3))).toEqual([239, 187, 191])
  })

  test("keeps the output order and allocates a distinct filename column", async () => {
    const a = await table("source_file;id;source_file_2\na;1;b", "one.csv")
    const b = await table(
      "id,source_file_2,source_file\n2,y,x",
      "two, copy.csv"
    )
    const result = mergeTables([b, a], true)
    expect(result.missing).toBe(false)
    expect(result.headers).toEqual([
      "id",
      "source_file_2",
      "source_file",
      "source_file_3",
    ])
    expect(result.preview).toEqual([
      ["2", "y", "x", "two, copy.csv"],
      ["1", "b", "a", "one.csv"],
    ])
    expect(await result.output.text()).toContain('"two, copy.csv"')
  })

  test("limits the preview without dropping rows from the export", async () => {
    const a = await table("a,b\n" + "1,2\n".repeat(15))
    const b = await table("a,b\n,\n")
    const result = mergeTables([a, b], false)
    expect(result.total).toBe(16)
    expect(result.preview.length).toBeLessThan(16)
    expect((await result.output.text()).endsWith("1,2\r\n,\r\n")).toBe(true)
  })

  test.each([
    ["", { kind: "invalid" }],
    ["\r\n\n", { kind: "invalid" }],
    ['id,text\n1,"oops', { kind: "invalid" }],
    ["x, ,y\n1,2,3", { kind: "header" }],
    ["a, a\n1,2", { kind: "header" }],
    ["a,b\n1,2\n3,4,5", { kind: "wide", row: 3 }],
    ["a,b\n1,2\n\n3,4,5", { kind: "wide", row: 4 }],
  ])(
    "identifies an ambiguous or malformed input %s",
    async (input, problem) => {
      expect(await readTable(new File([input], "orders.csv"))).toEqual(problem)
    }
  )
})

test("distinguishes a quoted empty record from physically blank lines", async () => {
  const one = await table('ID\n1\n\n""\n2\n')
  expect(one.rows).toEqual([["1"], [""], ["2"]])
  const multi = await table('id,note\r\n1,"text\r\n\r\nend"\r\n\r\n2,done')
  expect(multi.rows).toEqual([
    ["1", "text\r\n\r\nend"],
    ["2", "done"],
  ])
})

test("recognizes punctuation inside data and honors TSV and explicit separators", async () => {
  const comma = await table("id,label|kind|n\n1,foo|bar|baz\n2,one|two|three")
  expect(comma.headers).toEqual(["id", "label|kind|n"])
  const tabs = await table("ID\tName,Title\n1\tAlex,Dr", "data.tsv")
  expect(tabs.headers).toEqual(["ID", "Name,Title"])
  const directive = await table("sep=;\r\nid;value,cost\r\n1;1,25")
  expect(directive.rows).toEqual([["1", "1,25"]])
})
