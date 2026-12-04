// @vitest-environment node
import { readFileSync } from "node:fs"
import { MetadataVersion, tableFromArrays, tableToIPC } from "apache-arrow"
import { Endianness } from "apache-arrow/fb/endianness"
import { Message } from "apache-arrow/fb/message"
import { MessageHeader } from "apache-arrow/fb/message-header"
import { Schema } from "apache-arrow/fb/schema"
import { Builder } from "flatbuffers"
import { describe, expect, it } from "vitest"
import { ArrowSession } from "./session"

describe("Arrow IPC viewing", () => {
  it.each([
    "./station-readings.feather",
    "./fixtures/station-readings-zstd.feather",
  ])("reads a PyArrow Feather v2 table from %s", (file) => {
    const session = ArrowSession.open(
      readFileSync(new URL(file, import.meta.url))
    )
    expect(session.info.count).toBe(144)
    expect(session.info.fields[3]).toMatchObject({
      name: "cost",
      type: "Decimal(22, 2)",
    })
    expect(session.info.fields[6]?.children.map((child) => child.name)).toEqual(
      ["coord", "note"]
    )
    expect(session.page(0)[0]).toEqual([
      "Ridge",
      "9007199254740993",
      "12.5",
      "12345678901234567890.00",
      "2025-11-04T07:00:00.000123456Z",
      "[-1, 0]",
      '{"coord": [35.6512, -97.2641], "note": null}',
      "0x0012",
    ])
    expect(session.page(0)[4]?.[2]).toBeNull()
    expect(session.page(1)[0]?.[1]).toBe("9007199254741043")
    expect(session.page(2)).toHaveLength(44)
  })

  it.each(["file", "stream"] as const)(
    "opens an IPC %s and keeps unsigned integers exact",
    (format) => {
      const data = tableFromArrays({
        stock_id: new BigUint64Array([18_446_744_073_709_551_615n]),
      })
      const session = ArrowSession.open(tableToIPC(data, format))
      expect(session.page(0)).toEqual([["18446744073709551615"]])
    }
  )

  it("keeps the schema of an empty IPC file", () => {
    const session = ArrowSession.open(
      tableToIPC(tableFromArrays({ id: new Int32Array() }), "file")
    )
    expect(session.info.count).toBe(0)
    expect(session.info.fields[0]).toMatchObject({ name: "id", type: "Int32" })
    expect(session.page(0)).toEqual([])
  })

  it("preserves neighboring fields with the same name and different types", () => {
    const session = ArrowSession.open(
      readFileSync(new URL("./fixtures/repeated-fields.arrow", import.meta.url))
    )
    expect(session.info.fields.map(({ name, type }) => [name, type])).toEqual([
      ["item", "Int64"],
      ["item", "Utf8"],
    ])
    expect(session.page(0)).toEqual([["7", "different type"]])
  })

  it("distinguishes legacy Feather from an IPC parse error", () => {
    expect(() => ArrowSession.open(new TextEncoder().encode("FEA1"))).toThrow(
      "legacy"
    )
    expect(() => ArrowSession.open(new TextEncoder().encode("broken"))).toThrow(
      /metadata|schema/i
    )
  })

  it("detects a big-endian schema before it can display incorrect values", () => {
    const builder = new Builder()
    const schema = Schema.createSchema(builder, Endianness.Big, 0, 0, 0)
    const message = Message.createMessage(
      builder,
      MetadataVersion.V5,
      MessageHeader.Schema,
      schema,
      0n,
      0
    )
    Message.finishMessageBuffer(builder, message)
    const metadata = builder.asUint8Array()
    const stream = new Uint8Array(8 + metadata.length)
    const header = new DataView(stream.buffer)
    header.setInt32(0, -1, true)
    header.setInt32(4, metadata.length, true)
    stream.set(metadata, 8)
    expect(() => ArrowSession.open(stream)).toThrow("bigEndian")
  })
})
