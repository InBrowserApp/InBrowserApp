import Papa from "papaparse"
import { describe, expect, it } from "vitest"

import { sampleCsv } from "./sample"
import type { SampleOptions } from "./sample"

const settings: SampleOptions = {
  lang: "en",
  header: true,
  mode: "rows",
  size: "3",
  seed: "test-sample",
}

function sample(
  source: string | Uint8Array,
  options: Partial<SampleOptions> = {},
  name = ""
) {
  const result = sampleCsv(source, { ...settings, ...options }, name)
  if (result.kind !== "sample") throw new Error(`Unexpected ${result.kind}`)
  return result
}

describe("CSV random sampling", () => {
  it("keeps the header and picks distinct positions in source order", () => {
    const source = "id\n" + Array.from({ length: 30 }, (_, n) => n).join("\n")
    const result = sample(source)
    expect(result).toMatchObject({
      selected: 3,
      total: 30,
      seed: "test-sample",
    })
    expect(sample(source).csv).toBe(result.csv)
    expect(sample(source, { seed: "other-seed" }).csv).not.toBe(result.csv)
    const [header, ...rows] = result.csv.split("\n")
    expect(header).toBe("id")
    expect(new Set(rows).size).toBe(3)
    expect(rows).toEqual([...rows].sort((a, b) => Number(a) - Number(b)))
  })

  it("keeps the sampled positions distinct when a seeded draw repeats one", () => {
    const source = "id\n0\n1\n2\n3"
    expect(sample(source, { seed: "collision-1" }).csv).toBe("id\n1\n2\n3")
  })

  it("keeps quoted delimiters, multiline fields, blank cells, and duplicate rows", () => {
    const input =
      '\ufeffCode,Description\r\n001,"comma, here"\r\n002,"line\r\nbreak"\r\n,\r\n001,"comma, here"\r\n'
    const result = sample(input, { size: "4" })
    expect(result.total).toBe(4)
    expect(Papa.parse(result.csv, { skipEmptyLines: true }).data).toEqual([
      ["Code", "Description"],
      ["001", "comma, here"],
      ["002", "line\r\nbreak"],
      ["", ""],
      ["001", "comma, here"],
    ])
  })

  it("preserves a quoted empty single-column record", () => {
    const source = 'id\n""\nnext\n'
    const result = sample(source, { size: "2" })
    expect(result.total).toBe(2)
    expect(result.csv).toBe(source)
    expect(sample('""', { header: false, size: "1" }).csv).toBe('""')
  })

  it("keeps record boundaries with mixed line endings", () => {
    const source = 'id,value\r\n1,a\n2,"b\nc"\r\n3,d'
    const result = sample(source)
    expect(result.total).toBe(3)
    expect(result.csv).toBe('id,value\r\n1,a\r\n2,"b\nc"\r\n3,d')
  })

  it("uses a TSV filename clue before guessing from comma-rich fields", () => {
    const source =
      "City, state\tName, title\nAustin, TX\tMaria, PhD\nOslo, Norway\tJon, MSc"
    const result = sample(source, { size: "2" }, "places.tsv")
    expect(result.delimiter).toBe("\t")
    expect(Papa.parse(result.csv, { delimiter: "\t" }).data).toEqual([
      ["City, state", "Name, title"],
      ["Austin, TX", "Maria, PhD"],
      ["Oslo, Norway", "Jon, MSc"],
    ])
  })

  it("recognizes an Excel separator directive and supports an explicit separator", () => {
    const source = "SEP=;\r\nName;Stock\r\nPen;1\r\nPencil;2"
    const result = sample(source, { size: "2" })
    expect(result.total).toBe(2)
    expect(result.delimiter).toBe(";")
    expect(result.csv).toBe(source)
    const decimalComma =
      '10,0;20,0;30,0;"Boston; East"\n11,0;21,0;31,0;"Paris; West"'
    const explicit = sample(decimalComma, {
      separator: ";",
      header: false,
      size: "2",
    })
    expect(Papa.parse(explicit.csv, { delimiter: ";" }).data).toEqual([
      ["10,0", "20,0", "30,0", "Boston; East"],
      ["11,0", "21,0", "31,0", "Paris; West"],
    ])
  })

  it("preserves UTF-16 TSV data and rejects unsupported encodings", async () => {
    const source = "\ufeffcity\tname\r\nZürich\tMüller"
    const bytes = new Uint8Array(source.length * 2)
    const view = new DataView(bytes.buffer)
    for (let index = 0; index < source.length; index++) {
      view.setUint16(index * 2, source.charCodeAt(index), true)
    }
    const result = sample(bytes, { size: "1" }, "places.tsv")
    expect(result.csv).toBe(source.slice(1))
    expect(new Uint8Array(await result.blob.arrayBuffer())).toEqual(bytes)
    expect(
      sampleCsv(new Uint8Array([0x5a, 0xfc]), settings, "invalid.csv")
    ).toEqual({ kind: "failed" })
  })

  it.each(["\t", ";"])(
    "keeps the source separator %j without a header",
    (delimiter) => {
      const input = `001${delimiter}A\n002${delimiter}B\n003${delimiter}C`
      const result = sample(input, { header: false })
      expect(result.delimiter).toBe(delimiter)
      expect(result.csv).toBe(input)
      expect(result.total).toBe(3)
    }
  )

  it("rounds a percentage up using the written decimal", () => {
    const case25 = "id\n" + Array.from({ length: 25 }, (_, n) => n).join("\n")
    expect(sample(case25, { mode: "percentage", size: "10" }).selected).toBe(3)
    const case10k =
      "id\n" + Array.from({ length: 10000 }, (_, n) => n).join("\n")
    expect(
      sample(case10k, { mode: "percentage", size: "0,07", lang: "de" }).selected
    ).toBe(7)
    expect(sample(case25, { mode: "percentage", size: "100" }).selected).toBe(
      25
    )
  })

  it("redraws a random value outside the unbiased index range", () => {
    const source = Array.from({ length: 10000 }, (_, index) => index).join("\n")
    expect(
      sample(source, { header: false, size: "1", seed: "retry-1032304" }).csv
    ).toBe("9763")
  })

  it("returns a fresh reproducible seed and limits the preview only", () => {
    const input = "id\n" + Array.from({ length: 12 }, (_, n) => n).join("\n")
    const result = sample(input, { size: "9", seed: " " })
    expect(result.seed).toMatch(/^[a-z0-9]+$/)
    expect(sample(input, { size: "9", seed: result.seed }).csv).toBe(result.csv)
    expect(result.preview.split("\n")).toHaveLength(8)
    expect(result.csv.split("\n")).toHaveLength(10)
    const long = sample("note\n" + "x".repeat(8000), { size: "1" })
    expect(long.preview).toHaveLength(6000)
    expect(long.csv).toHaveLength(8005)
  })

  it("reports empty, header-only, and malformed sources", () => {
    expect(sampleCsv(" \n", settings)).toEqual({ kind: "noRows" })
    expect(sampleCsv(new Uint8Array(), settings, "empty.csv")).toEqual({
      kind: "noRows",
    })
    expect(sampleCsv("header,only\n", settings)).toEqual({ kind: "noRows" })
    expect(sampleCsv('id,name\n1,"open', settings)).toEqual({
      kind: "invalidCsv",
    })
  })

  it.each(["0", "-1", "1.5", "3", "x"])(
    "rejects the row count %s for two rows",
    (size) => {
      expect(sampleCsv("id\n1\n2", { ...settings, size })).toEqual({
        kind: "invalidRows",
        total: 2,
      })
    }
  )

  it.each(["0", "-1", "100.000000000000001", "x"])(
    "rejects the percentage %s",
    (size) => {
      expect(
        sampleCsv("id\n1\n2", { ...settings, mode: "percentage", size })
      ).toEqual({ kind: "invalidPercent" })
    }
  )
})
