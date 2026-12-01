// @vitest-environment node
import { createZip } from "@workspace/archive/write-zip"
import { BlobReader, Uint8ArrayWriter, ZipReader } from "@zip.js/zip.js"
import { describe, expect, it } from "vitest"

import {
  makePart,
  parsePartSize,
  partInfo,
  planJoin,
  planSplit,
  type SizeUnit,
} from "./parts"

const file = (name: string, contents = "sample") => new File([contents], name)

describe("split planning", () => {
  it.each([
    ["1", "B", 1],
    ["2.5", "KiB", 2560],
    ["0.1", "MiB", 104857],
    ["2", "GiB", 2 * 1024 ** 3],
    ["", "B", null],
    ["0.1", "B", null],
    ["-10", "MiB", null],
    ["Infinity", "MiB", null],
    ["9007199254740992", "B", null],
  ] as const)("parses %s %s as bytes", (value, unit: SizeUnit, expected) => {
    expect(parsePartSize(value, unit)).toBe(expected)
  })

  it("keeps one part for an empty file and uses a flat archive name", () => {
    const plan = planSplit(new File([], "a\\b"), 1)
    expect(plan.count).toBe(1)
    expect(partInfo(plan, 0)).toEqual({
      name: "a_b.part001-of-001",
      start: 0,
      end: 0,
    })
    expect(makePart(plan, 0).size).toBe(0)
    expect(planJoin([makePart(plan, 0)])).toMatchObject({
      kind: "ready",
      size: 0,
    })
  })

  it("keeps long Unicode names usable after extraction and joining", () => {
    const plan = planSplit(file(`${"🚀".repeat(62)}.bin`), 3)
    const parts = [makePart(plan, 0), makePart(plan, 1)]
    expect(plan.name).toBe(`${"🚀".repeat(56)}.bin`)
    expect(new TextEncoder().encode(parts[0]!.name).length).toBe(243)
    expect(planJoin(parts)).toMatchObject({ kind: "ready", name: plan.name })
    expect(planSplit(file(`name.${"a".repeat(250)}`), 3).name).toHaveLength(229)
    expect(planSplit(file("a".repeat(255)), 3).name).toBe("a".repeat(229))
    expect(planSplit(file(`${".".repeat(251)}.bin`), 3).name).toBe("_.bin")
    expect(planJoin([file(`${"a".repeat(247)}.bin.001`)])).toMatchObject({
      kind: "ready",
      name: `${"a".repeat(240)}.bin`,
    })
  })

  it("packages numbered parts and reconstructs exactly the original file", async () => {
    const data = Uint8Array.from({ length: 2600 }, (_, index) => index % 256)
    const source = new File([data], "backup.bin")
    const plan = planSplit(source, 1024)
    const parts = Array.from({ length: plan.count }, (_, index) =>
      makePart(plan, index)
    )
    expect(parts.map((part) => part.size)).toEqual([1024, 1024, 552])
    expect(parts.map((part) => part.name)).toEqual([
      "backup.bin.part001-of-003",
      "backup.bin.part002-of-003",
      "backup.bin.part003-of-003",
    ])
    const archive = await createZip(
      parts.map((part) => ({ path: part.name, file: part })),
      0,
      new AbortController().signal,
      () => {}
    )
    const reader = new ZipReader(new BlobReader(archive))
    const entries = (await reader.getEntries()).filter(
      (entry) => !entry.directory
    )
    const extracted = await Promise.all(
      entries.map(
        async (entry) =>
          new File(
            [new Uint8Array(await entry.getData(new Uint8ArrayWriter()))],
            entry.filename
          )
      )
    )
    await reader.close()
    const result = planJoin(extracted.reverse())
    expect(result).toMatchObject({
      kind: "ready",
      name: "backup.bin",
      size: 2600,
    })
    if (result?.kind !== "ready") throw new Error("Expected a joinable set")
    expect(new Uint8Array(await new Blob(result.files).arrayBuffer())).toEqual(
      data
    )
  })
})

describe("join planning", () => {
  it("orders plain numeric suffixes by value and preserves the entire basename", async () => {
    const parts = [
      file("backup.tar.gz.002", "two"),
      file("backup.tar.gz.0001", "one"),
    ]
    const result = planJoin(parts)
    expect(result).toEqual({
      kind: "ready",
      name: "backup.tar.gz",
      files: [...parts].reverse(),
      size: 6,
      totalKnown: false,
    })
  })

  it.each([
    [["b.001", "b.003"], { kind: "missingPart", index: 2 }],
    [
      ["b.part001-of-003", "b.part002-of-003"],
      { kind: "missingPart", index: 3 },
    ],
    [["b.part002-of-002"], { kind: "missingPart", index: 1 }],
    [["b.001", "b.0001"], { kind: "duplicatePart", index: 1 }],
    [["b.001", "b.part002-of-002"], { kind: "mixedParts" }],
    [["b.001", "other.002"], { kind: "mixedParts" }],
    [["b.part001-of-002", "b.part002-of-003"], { kind: "mixedParts" }],
    [["b.001", "not-a-part"], { kind: "invalidPart" }],
    [["b.part003-of-002"], { kind: "invalidPart" }],
    [["b.part001-of-9007199254740992"], { kind: "invalidPart" }],
    [["b.9007199254740992"], { kind: "invalidPart" }],
    [["b.000"], { kind: "invalidPart" }],
    [["../unsafe.001"], { kind: "invalidPart" }],
  ] as const)(
    "identifies incomplete or invalid selections %j",
    (names, expected) => {
      expect(planJoin(names.map((name) => file(name)))).toEqual(expected)
    }
  )

  it.each([
    ["1234", "1", "123"],
    ["1234", "1234", ""],
    ["1234", "1234", "12345"],
  ])(
    "rejects generated sets with incompatible contents lengths %j",
    (...contents) => {
      const generated = contents.map((data, index) =>
        file(`b.part00${index + 1}-of-003`, data)
      )
      expect(planJoin(generated)).toEqual({ kind: "inconsistentPartSize" })
      const plain = contents.map((data, index) =>
        file(`b.00${index + 1}`, data)
      )
      expect(planJoin(plain)).toMatchObject({
        kind: "ready",
        totalKnown: false,
      })
    }
  )

  it("treats an empty selection as the starting state", () => {
    expect(planJoin([])).toBeUndefined()
  })
})
