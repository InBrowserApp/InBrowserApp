import { describe, expect, it } from "vitest"
import { readCsv, encodeCsv, parseCsv } from "@workspace/record-csv/table"
import { splitCsv } from "./split"

const utf8 = new TextEncoder()

describe("CSV splitting", () => {
  it("splits 2,500 data rows without breaking a quoted multiline cell at a boundary", async () => {
    const header = "order_id,note"
    const original = Array.from({ length: 2500 }, (_, index) => {
      const order = String(index + 1).padStart(5, "0")
      return `${order},${index === 999 ? '"Floor 2, room A\r\nRing ""Blue"""' : "ok"}`
    })
    const source = [header, ...original].join("\r\n") + "\r\n"
    const result = splitCsv(utf8.encode(source), "orders.CSV", 1000)
    if ("kind" in result) throw new Error("Expected CSV files")
    expect(result.totalRows).toBe(2500)
    expect(result.zipName).toBe("orders-split.zip")
    expect(result.files.map((file) => file.name)).toEqual([
      "orders-part-1.csv",
      "orders-part-2.csv",
      "orders-part-3.csv",
    ])
    const tables = await Promise.all(
      result.files.map(async (file) =>
        readCsv(new Uint8Array(await file.arrayBuffer()), file.name)
      )
    )
    expect(tables.map(({ rows }) => rows.length - 1)).toEqual([1000, 1000, 500])
    expect(tables.map(({ rows }) => rows[0])).toEqual(
      Array(3).fill(["order_id", "note"])
    )
    expect(tables[0]!.rows.at(-1)).toEqual([
      "01000",
      'Floor 2, room A\r\nRing "Blue"',
    ])
    expect(tables.flatMap(({ rows }) => rows.slice(1))).toEqual(
      parseCsv(source).rows.slice(1)
    )
  })

  it("preserves a UTF-16 BOM, delimiter, line endings, and values in every output", async () => {
    const source = 'sep=;\r\nid;note\r\n01;"acento\n中文"\r\n02;" lead "'
    const { format } = parseCsv("\uFEFF" + source, "input.csv", "utf-16le")
    const result = splitCsv(encodeCsv(source, format), ".csv", 1)
    if ("kind" in result) throw new Error("Expected CSV files")
    expect(result.zipName).toBe("data-split.zip")
    const data = new Uint8Array(await result.files[0]!.arrayBuffer())
    expect(Array.from(data.subarray(0, 2))).toEqual([0xff, 0xfe])
    expect(readCsv(data, "part.csv")).toEqual({
      rows: [
        ["id", "note"],
        ["01", "acento\n中文"],
      ],
      format,
    })
    expect(
      new TextDecoder("utf-16le").decode(await result.files[1]!.arrayBuffer())
    ).toBe('sep=;\r\nid;note\r\n02;" lead "')
  })

  it("numbers parts so sorting names retains their order", () => {
    const rows = Array.from({ length: 10 }, (_, i) => String(i + 1))
    const result = splitCsv(
      utf8.encode(["id", ...rows].join("\n")),
      "dir\\records.csv",
      1
    )
    if ("kind" in result) throw new Error("Expected CSV files")
    expect(result.files[0]!.name).toBe("dir_records-part-01.csv")
    expect(result.files[9]!.name).toBe("dir_records-part-10.csv")
  })

  it("prefers a consistent comma CSV when literal pipes look like extra columns", async () => {
    const source =
      'id,label|kind|n\r\n1,"foo|bar|baz\r\nmore"\r\n\r\n2,one|two|three'
    const result = splitCsv(utf8.encode(source), "orders.csv", 2)
    if ("kind" in result) throw new Error("Expected CSV files")
    const parts = await Promise.all(result.files.map((file) => file.text()))
    expect(
      parts.map((part) => parseCsv(part, "part.csv", "utf-8", ",").rows)
    ).toEqual([
      [["id", "label|kind|n"], ["1", "foo|bar|baz\r\nmore"], [""]],
      [
        ["id", "label|kind|n"],
        ["2", "one|two|three"],
      ],
    ])
  })

  it("preserves a clear non-comma delimiter and retains short CSV records", async () => {
    const semicolon = splitCsv(
      utf8.encode('id;note\n1;"has;semicolon"\n2;done'),
      "data.csv",
      1
    )
    if ("kind" in semicolon) throw new Error("Expected CSV files")
    expect(await semicolon.files[0]!.text()).toBe('id;note\n1;"has;semicolon"')

    const ragged = splitCsv(utf8.encode("id,note\n1\n2,done"), "data.csv", 2)
    if ("kind" in ragged) throw new Error("Expected CSV files")
    expect(await ragged.files[0]!.text()).toBe("id,note\n1\n2,done")
  })

  it("recognizes a quoted record after the delimiter detector's sample", async () => {
    const source =
      "id,label|kind|n\n" +
      "1,foo|bar|baz\n".repeat(25) +
      '3,"foo|""bar\n\n""|baz"'
    const result = splitCsv(utf8.encode(source), "records.csv", 25)
    if ("kind" in result) throw new Error("Expected CSV files")
    expect(result.totalRows).toBe(26)
    const tail = await result.files[1]!.text()
    expect(parseCsv(tail, "part.csv", "utf-8", ",").rows).toEqual([
      ["id", "label|kind|n"],
      ["3", 'foo|"bar\n\n"|baz'],
    ])
  })

  it.each([0, -1, 1.5, Infinity])(
    "rejects invalid limits such as %s",
    (limit) => {
      expect(splitCsv(utf8.encode("id\n1"), "orders.csv", limit)).toEqual({
        kind: "invalidLimit",
      })
    }
  )

  it.each(["", "id,note\n"])("reports missing data in %j", (csv) => {
    expect(splitCsv(utf8.encode(csv), "orders.csv", 1)).toEqual({
      kind: "noRows",
    })
  })

  it("rejects malformed quotation and bytes that cannot be decoded", () => {
    expect(
      splitCsv(utf8.encode('id,note\n1,"missing end'), "orders.csv", 1)
    ).toEqual({ kind: "invalidCsv" })
    expect(splitCsv(new Uint8Array([0xc3, 0x28]), "orders.csv", 1)).toEqual({
      kind: "invalidCsv",
    })
  })
})

describe("size limits", () => {
  it("rejects a size below one byte", () => {
    expect(splitCsv(utf8.encode("id\n1"), "a.csv", 0, "bytes")).toEqual({
      kind: "invalidSize",
    })
  })
  it.each(["utf-8", "utf-16le", "utf-16be"] as const)(
    "fits the exact bytes including BOM, directive, CRLF, quoting and multiline records in %s",
    async (encoding) => {
      const heading = "sep=;\r\nid;note\r\n"
      const row = '1;"📦 北京\r\n""fragile"""\r\n'
      const sample = heading + row + "2;tail\r\n"
      const { format } = parseCsv("\uFEFF" + sample, "input.csv", encoding)
      const bytes = encodeCsv(sample, format)
      const cap = encodeCsv(heading + row, format).length
      const result = splitCsv(bytes, "input.csv", cap, "bytes")
      if ("kind" in result) throw new Error("Expected CSV files")
      expect(result.files.map((f) => f.size)).toEqual([
        cap,
        encodeCsv(heading + "2;tail\r\n", format).length,
      ])
      const tables = await Promise.all(
        result.files.map(async (file) =>
          readCsv(new Uint8Array(await file.arrayBuffer()), file.name)
        )
      )
      expect(tables.flatMap((t) => t.rows.slice(1))).toEqual([
        ["1", '📦 北京\r\n"fragile"'],
        ["2", "tail"],
      ])
      expect(
        tables.every((t) => t.format.encoding === encoding && t.format.bom)
      ).toBe(true)
      expect(splitCsv(bytes, "input.csv", cap - 1, "bytes")).toEqual({
        kind: "tooLarge",
        row: 1,
        bytes: cap,
      })
    }
  )
  it("counts output quotes, omits a trailing newline when absent and avoids a partial result on oversized rows", async () => {
    const bytes = utf8.encode("a,b\n1,a\n2,b\n3,c\n4,x|y1234")
    const result = splitCsv(bytes, "a.csv", 15, "bytes")
    if ("kind" in result) throw new Error("Expected CSV files")
    expect(await Promise.all(result.files.map((f) => f.text()))).toEqual([
      "a,b\n1,a\n2,b\n3,c",
      'a,b\n4,"x|y1234"',
    ])
    expect(splitCsv(bytes, "a.csv", 14, "bytes")).toEqual({
      kind: "tooLarge",
      row: 4,
      bytes: 15,
    })
  })
})
