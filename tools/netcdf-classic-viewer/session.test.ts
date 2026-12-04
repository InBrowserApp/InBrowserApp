// @vitest-environment node
import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { NcSession, UnsupportedFormat } from "./session"

function fixture(path: string) {
  return new Blob([
    new Uint8Array(readFileSync(new URL(path, import.meta.url))),
  ])
}

function words(...values: number[]) {
  const output = new Uint8Array(values.length * 4)
  const view = new DataView(output.buffer)
  values.forEach((value, index) => view.setUint32(index * 4, value))
  return output
}

describe("NetCDF Classic viewing", () => {
  it("preserves record dimensions, packed values, signed byte attributes and UTF-8", async () => {
    const session = await NcSession.open(fixture("./ocean-observations.nc"))
    expect(session.info.format).toBe("CDF-2")
    expect(session.info.dimensions[0]).toEqual({
      name: "time",
      length: 4,
      unlimited: true,
    })
    expect(session.info.attributes).toContainEqual({
      name: "note",
      type: "NC_CHAR",
      value: "Résumé · 观测",
    })
    const temperature = session.info.variables.findIndex(
      ({ name }) => name === "temperature"
    )
    expect(await session.sample(temperature)).toEqual({
      values: [
        "152",
        "150",
        "151",
        "154",
        "153",
        "152",
        "156",
        "-9999",
        "154",
        "157",
        "155",
        "156",
      ],
      total: 12,
    })
    const qc = session.info.variables.findIndex(
      ({ name }) => name === "quality_flag"
    )
    expect(session.info.variables[qc]?.attributes).toContainEqual({
      name: "flag_values",
      type: "NC_BYTE",
      value: "[-1, 0, 1]",
    })
    expect((await session.sample(qc)).values).toContain("-1")
  })

  it("reads consecutive unpadded records in a CDF-1 byte variable", async () => {
    const session = await NcSession.open(fixture("./fixtures/single-record.nc"))
    expect(session.info.format).toBe("CDF-1")
    expect(await session.sample(0)).toEqual({
      values: ["-1", "7", "-2", "3"],
      total: 4,
    })
  })

  it("preserves text attribute bytes and distinguishes character values", async () => {
    const session = await NcSession.open(
      new Blob([
        new Uint8Array([67, 68, 70, 1]),
        words(0, 0, 0, 12, 2, 4),
        "utf8",
        words(2, 4),
        new Uint8Array([0xef, 0xbb, 0xbf, 0x78]),
        words(4),
        "text",
        words(2, 4),
        new Uint8Array([0x63, 0x61, 0x66, 0xe9]),
        words(11, 1, 4),
        "char",
        words(0, 0, 0, 2, 4, 104),
        " ",
        new Uint8Array(3),
      ])
    )
    expect(session.info.attributes.map(({ value }) => value)).toEqual([
      "\uFEFFx",
      "café",
    ])
    expect(await session.sample(0)).toEqual({ values: ['" "'], total: 1 })
  })

  it("reads a single scalar using a CDF-2 offset larger than four GiB", async () => {
    const offset = 2 ** 32 + 64
    const header = new Blob([
      new Uint8Array([67, 68, 70, 2]),
      words(0, 0, 0, 0, 0, 11, 1, 4),
      "test",
      words(0, 0, 0, 4, 4, 1, 64),
    ])
    const reads: [number, number][] = []
    class SparseFile extends Blob {
      override get size() {
        return offset + 4
      }
      override slice(start = 0, end = this.size) {
        reads.push([start, end])
        if (start === offset) return new Blob([words(123)])
        return header.slice(start, end)
      }
    }
    const session = await NcSession.open(new SparseFile())
    expect(await session.sample(0)).toEqual({ values: ["123"], total: 1 })
    expect(reads).toEqual([
      [0, 4],
      [0, 65536],
      [offset, offset + 4],
    ])
  })

  it("opens empty Classic data and distinguishes a valid newer signature", async () => {
    const session = await NcSession.open(fixture("./fixtures/empty.nc"))
    expect(session.info).toEqual({
      format: "CDF-1",
      attributes: [],
      dimensions: [],
      variables: [],
    })
    await expect(
      NcSession.open(new Blob([new Uint8Array([67, 68, 70, 5])]))
    ).rejects.toThrow(UnsupportedFormat)
  })
})
