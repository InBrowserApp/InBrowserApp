import { expect, test } from "vitest"
import { parquetMetadata, parquetReadObjects } from "hyparquet"
import { compressors } from "hyparquet-compressors"
import { readCsv, writeParquet } from "./conversion"

const options = { delimiter: "", header: true }

test("writes typed, Snappy-compressed Parquet with exact IDs and integers", async () => {
  const csv = readCsv(
    '\uFEFFid;order;amount;paid;date;note\r\n00123;9223372036854775807;24.50;true;1969-12-31;"Hello;\nworld"\r\n00456;-9223372036854775808;;FALSE;2024-02-29;空\r\n',
    options
  )
  const kinds = csv.preview.columns.map(({ suggested }) => suggested)
  expect(kinds).toEqual([
    "text",
    "integer",
    "number",
    "boolean",
    "date",
    "text",
  ])
  expect(csv.preview.columns[0]?.examples).toEqual(["00123", "00456"])
  const parquet = writeParquet(csv, kinds)
  const file = {
    byteLength: parquet.byteLength,
    slice: (start: number, end?: number) => parquet.slice(start, end),
  }
  const metadata = parquetMetadata(parquet)
  expect(metadata.num_rows).toBe(2n)
  expect(metadata.row_groups[0]?.columns[0]?.meta_data?.codec).toBe("SNAPPY")
  expect(
    metadata.schema
      .slice(1)
      .map(({ type, converted_type }) => [type, converted_type])
  ).toEqual([
    ["BYTE_ARRAY", "UTF8"],
    ["INT64", undefined],
    ["DOUBLE", undefined],
    ["BOOLEAN", undefined],
    ["INT32", "DATE"],
    ["BYTE_ARRAY", "UTF8"],
  ])
  const rows = await parquetReadObjects({ file, compressors })
  expect(rows).toEqual([
    {
      id: "00123",
      order: 9223372036854775807n,
      amount: 24.5,
      paid: true,
      date: new Date("1969-12-31"),
      note: "Hello;\nworld",
    },
    {
      id: "00456",
      order: -9223372036854775808n,
      amount: null,
      paid: false,
      date: new Date("2024-02-29"),
      note: "空",
    },
  ])
})

test("uses an explicit type override and preserves nonempty text", async () => {
  const csv = readCsv("code|count|empty\n+00123| 21 |\n00001|005|", {
    ...options,
    delimiter: "|",
  })
  expect(csv.preview.columns[0]?.choices).toEqual(["text", "integer", "number"])
  const parquet = writeParquet(csv, ["integer", "text", "text"])
  const rows = await parquetReadObjects({
    file: {
      byteLength: parquet.byteLength,
      slice: (start, end) => parquet.slice(start, end),
    },
    compressors,
  })
  expect(rows).toEqual([
    { code: 123n, count: " 21 ", empty: null },
    { code: 1n, count: "005", empty: null },
  ])
})

test("falls back to text when values do not fit a numeric or date type", () => {
  const csv = readCsv(
    "oversize,rounded,tiny,overflow,invalidDate,mixed\n9223372036854775808,9007199254740993.0,1e-500,1e500,2026-02-30,1\n1,2,3,4,2026-02-28,x",
    options
  )
  expect(
    csv.preview.columns.map(({ suggested, choices }) => [suggested, choices])
  ).toEqual(Array.from({ length: 6 }, () => ["text", ["text"]]))
  expect(
    readCsv("date\n0001-01-01", options).preview.columns[0]?.suggested
  ).toBe("date")
})

test("keeps empty single-column records and only removes the terminal extra row", () => {
  const csv = readCsv('""\n""\nx\n""\n', options)
  expect(csv.preview.rows).toBe(3)
  expect(csv.columns).toEqual([{ name: "column_1", values: [null, "x", null] }])
  expect(readCsv('a;b\n1;2\n""\n', options).columns).toEqual([
    { name: "a", values: ["1", null] },
    { name: "b", values: ["2", null] },
  ])
  expect(readCsv("", options).preview.rows).toBe(0)
  expect(readCsv("id,city\n", options).preview.rows).toBe(0)
})

test("handles ragged data, optional headers, and duplicate or blank names", () => {
  const csv = readCsv("id,id,,id_2\n1,2,3,4,5\n6,7", options)
  expect(csv.columns.map(({ name }) => name)).toEqual([
    "id",
    "id_3",
    "column_3",
    "id_2",
    "column_5",
  ])
  expect(csv.columns[4]?.values).toEqual(["5", null])
  const unheaded = readCsv("001\tMadrid\n002\tOsaka", {
    ...options,
    header: false,
  })
  expect(unheaded.columns).toEqual([
    { name: "column_1", values: ["001", "002"] },
    { name: "column_2", values: ["Madrid", "Osaka"] },
  ])
  expect(() => readCsv('id\n"001', options)).toThrow("Invalid CSV")
})

test("rejects an output type unavailable for the parsed column", () => {
  const csv = readCsv("code\nABC123", options)
  expect(() => writeParquet(csv, ["integer"])).toThrow(
    "Invalid output column type"
  )
})
