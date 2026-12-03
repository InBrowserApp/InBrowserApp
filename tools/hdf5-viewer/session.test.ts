// @vitest-environment node
import { readFileSync } from "node:fs"
import { File } from "h5wasm"
import { describe, expect, it } from "vitest"
import { checkedRuntime, describeObject, readSlice } from "./session"

const coordinates = { indices: [], row: 0, column: 0 }

async function withFile(filename: string, check: (file: File) => void) {
  const { FS } = await checkedRuntime
  const path = "/fixture.h5"
  FS.writeFile(path, readFileSync(new URL(filename, import.meta.url)))
  const file = new File(path, "r")
  try {
    check(file)
  } finally {
    file.close()
    FS.unlink(path)
  }
}

describe("HDF5 object inspection", () => {
  it("reads groups and preserves 64-bit attributes, scalars, and compound data", () =>
    withFile("./field-survey.h5", (file) => {
      expect(
        describeObject(file, "/").children.map((child) => child.path)
      ).toEqual(["/observations", "/sites"])
      const data = describeObject(file, "/observations/temperature")
      expect(data).toMatchObject({ type: "Float32", shape: [3, 30, 14] })
      expect(data.attributes).toContainEqual({
        name: "precision test",
        type: "Uint64",
        value: "18446744073709551615",
      })
      expect(readSlice(file, "/sites/record_count", coordinates).rows).toEqual([
        ["18446744073709551615"],
      ])
      expect(readSlice(file, "/sites/location", coordinates)).toMatchObject({
        fields: ["identifier", "latitude"],
        rows: [
          ["9007199254740993", "70.1"],
          ["9007199254740994", "71.5"],
        ],
      })
    }))

  it("reads only the selected gzip-compressed array window", () =>
    withFile("./field-survey.h5", (file) => {
      const slice = readSlice(file, "/observations/temperature", {
        indices: [1],
        row: 2,
        column: 3,
      })
      expect(slice).toMatchObject({ startRow: 2, startColumn: 3 })
      expect(slice.rows).toHaveLength(24)
      expect(slice.rows[0]).toHaveLength(11)
      expect(slice.rows[0]?.slice(0, 3)).toEqual(["68.875", "69", "69.125"])
      expect(
        readSlice(file, "/sites/names", { ...coordinates, row: 1 }).rows
      ).toEqual([["Lakeshore"], ["温度站"]])
      expect(readSlice(file, "/sites/empty", coordinates).rows).toEqual([])
      expect(readSlice(file, "/sites/missing", coordinates).rows).toEqual([])
    }))

  it("reports a failed filter and a missing virtual source as read errors", () =>
    withFile("./fixtures/edge.h5", (file) => {
      expect(readSlice(file, "/big_endian", coordinates).rows).toEqual([
        ["1"],
        ["-2"],
        ["55000"],
      ])
      expect(() => readSlice(file, "/unknown_filter", coordinates)).toThrow(
        "HDF5 dataset read failed"
      )
      expect(() => readSlice(file, "/virtual_external", coordinates)).toThrow(
        "The dataset uses another file"
      )
      expect(() => readSlice(file, "/virtual_nested", coordinates)).toThrow(
        "The dataset uses another file"
      )
      expect(describeObject(file, "/outside")).toMatchObject({
        entry: { kind: "link" },
        target: "external.h5 · /entry",
      })
      expect(readSlice(file, "/virtual_current", coordinates).rows[0]).toEqual([
        "0",
        "0",
        "0",
        "0",
      ])
    }))
})
