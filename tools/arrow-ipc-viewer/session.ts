import {
  CompressionType,
  DataType,
  RecordBatchReader,
  compressionRegistry,
} from "apache-arrow"
import type { Field as ArrowField, RecordBatch } from "apache-arrow"
import { Endianness } from "apache-arrow/fb/endianness"
import { Footer } from "apache-arrow/fb/footer"
import { Message } from "apache-arrow/fb/message"
import { MessageHeader } from "apache-arrow/fb/message-header"
import { Schema } from "apache-arrow/fb/schema"
import { ByteBuffer } from "flatbuffers"
import { decompress as decompressZstd } from "fzstd"
import { decompress as decompressLz4 } from "lz4js"
import { formatCell } from "./values"
import type { Failure, Field, Info, Rows } from "./types"

compressionRegistry.set(CompressionType.LZ4_FRAME, { decode: decompressLz4 })
compressionRegistry.set(CompressionType.ZSTD, {
  decode: (bytes) => {
    const decoded = decompressZstd(bytes)
    // Arrow views numeric buffers with 8-byte typed arrays.
    return decoded.byteOffset % 8 === 0 ? decoded : decoded.slice()
  },
})

export class ArrowFormatError extends Error {
  constructor(readonly reason: Failure) {
    super(reason)
  }
}

function readEndianness(bytes: Uint8Array) {
  const header = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  if (String.fromCharCode(...bytes.subarray(0, 6)) === "ARROW1") {
    // The file footer stores the schema immediately before its length and closing magic.
    const footerEnd = bytes.byteLength - 10
    const footerStart = footerEnd - header.getUint32(footerEnd, true)
    const footer = Footer.getRootAsFooter(
      new ByteBuffer(bytes.subarray(footerStart, footerEnd))
    )
    return footer.schema()?.endianness()
  }
  // A stream starts with a schema message and an optional continuation marker.
  const lengthOffset = header.getInt32(0, true) === -1 ? 4 : 0
  const start = lengthOffset + 4
  const end = start + header.getUint32(lengthOffset, true)
  const message = Message.getRootAsMessage(
    new ByteBuffer(bytes.subarray(start, end))
  )
  return message.headerType() === MessageHeader.Schema
    ? (message.header(new Schema()) as Schema | null)?.endianness()
    : undefined
}

function fieldInfo({ name, type, nullable }: ArrowField): Field {
  const typeName = DataType.isDecimal(type)
    ? `Decimal(${type.precision}, ${type.scale})`
    : type.toString()
  return {
    name,
    type: typeName,
    nullable,
    children: (type.children ?? []).map(fieldInfo),
  }
}

export class ArrowSession {
  readonly info: Info

  static open(bytes: Uint8Array) {
    if (String.fromCharCode(...bytes.subarray(0, 4)) === "FEA1") {
      throw new ArrowFormatError("legacy")
    }
    const reader = RecordBatchReader.from(bytes).open()
    const schema = reader.schema
    if (!schema) throw new Error("Missing Arrow schema")
    if (readEndianness(bytes) === Endianness.Big)
      throw new ArrowFormatError("bigEndian")
    return new ArrowSession(schema.fields, [...reader])
  }

  private constructor(
    schema: ArrowField[],
    private batches: RecordBatch[]
  ) {
    const fields = schema.map(fieldInfo)
    this.info = {
      fields,
      count: batches.reduce((count, batch) => count + batch.numRows, 0),
      pageSize: Math.max(
        1,
        Math.min(50, Math.floor(2400 / Math.max(1, fields.length)))
      ),
    }
  }

  page(index: number): Rows {
    const start = index * this.info.pageSize
    const end = start + this.info.pageSize
    const rows: Rows = []
    if (start >= this.info.count) return rows
    let position = 0
    for (const batch of this.batches) {
      const first = Math.max(0, start - position)
      const last = Math.min(batch.numRows, end - position)
      for (let row = first; row < last; row++) {
        rows.push(batch.data.children.map((column) => formatCell(column, row)))
      }
      position += batch.numRows
      if (position >= end) break
    }
    return rows
  }
}
