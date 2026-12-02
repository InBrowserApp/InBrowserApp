import {
  decodePDFRawStream,
  PDFArray,
  PDFDict,
  PDFName,
  PDFNumber,
  PDFRawStream,
} from "pdf-lib"

const Filter = PDFName.of("Filter")
const DecodeParms = PDFName.of("DecodeParms")
const Flate = PDFName.of("FlateDecode")
const Lzw = PDFName.of("LZWDecode")

function option(params: PDFDict, key: string, fallback: number) {
  const value = params.lookup(PDFName.of(key))
  return value instanceof PDFNumber ? value.asNumber() : fallback
}

function paeth(left: number, up: number, diagonal: number) {
  const guess = left + up - diagonal
  const a = Math.abs(guess - left)
  const b = Math.abs(guess - up)
  const c = Math.abs(guess - diagonal)
  return a <= b && a <= c ? left : b <= c ? up : diagonal
}

function png(data: Uint8Array, rowBytes: number, pixelBytes: number) {
  const encodedRow = rowBytes + 1
  if (data.length % encodedRow) throw new Error("Incomplete PNG predictor row")
  const rows = data.length / encodedRow
  const result = new Uint8Array(rows * rowBytes)
  for (let row = 0; row < rows; row++) {
    const start = row * rowBytes
    const mode = data[row * encodedRow]!
    if (mode > 4) throw new Error("Unknown PNG predictor filter")
    for (let col = 0; col < rowBytes; col++) {
      const left = col >= pixelBytes ? result[start + col - pixelBytes]! : 0
      const up = row > 0 ? result[start + col - rowBytes]! : 0
      const diagonal =
        row > 0 && col >= pixelBytes
          ? result[start + col - rowBytes - pixelBytes]!
          : 0
      let bias = 0
      switch (mode) {
        case 1:
          bias = left
          break
        case 2:
          bias = up
          break
        case 3:
          bias = Math.floor((left + up) / 2)
          break
        case 4:
          bias = paeth(left, up, diagonal)
          break
      }
      result[start + col] = data[row * encodedRow + col + 1]! + bias
    }
  }
  return result
}

function tiff(
  data: Uint8Array,
  rowBytes: number,
  samples: number,
  colors: number,
  bits: number
) {
  if (data.length % rowBytes) throw new Error("Incomplete TIFF predictor row")
  const mask = 2 ** bits - 1
  for (let start = 0; start < data.length; start += rowBytes) {
    const row = data.subarray(start, start + rowBytes)
    const read = (offset: number) => {
      const byte = Math.floor(offset / 8)
      return bits === 16
        ? (row[byte]! << 8) | row[byte + 1]!
        : (row[byte]! >>> (8 - bits - (offset % 8))) & mask
    }
    for (let sample = colors; sample < samples; sample++) {
      const offset = sample * bits
      const byte = Math.floor(offset / 8)
      const value = (read(offset) + read(offset - colors * bits)) & mask
      if (bits === 16) {
        row[byte] = value >>> 8
        row[byte + 1] = value
      } else {
        const shift = 8 - bits - (offset % 8)
        row[byte] = (row[byte]! & ~(mask << shift)) | (value << shift)
      }
    }
  }
  return data
}

function applyPredictor(data: Uint8Array, filter: unknown, params: unknown) {
  if (!(params instanceof PDFDict) || (filter !== Flate && filter !== Lzw))
    return data
  const predictor = option(params, "Predictor", 1)
  if (predictor === 1) return data
  const colors = option(params, "Colors", 1)
  const bits = option(params, "BitsPerComponent", 8)
  const columns = option(params, "Columns", 1)
  const rowBits = colors * columns * bits
  if (
    !Number.isSafeInteger(colors) ||
    colors < 1 ||
    !Number.isSafeInteger(columns) ||
    columns < 1 ||
    ![1, 2, 4, 8, 16].includes(bits) ||
    !Number.isSafeInteger(rowBits)
  ) {
    throw new Error("Invalid predictor row size")
  }
  const rowBytes = Math.ceil(rowBits / 8)
  if (predictor === 2)
    return tiff(data, rowBytes, colors * columns, colors, bits)
  if (Number.isInteger(predictor) && predictor >= 10 && predictor <= 15) {
    return png(data, rowBytes, Math.ceil((colors * bits) / 8))
  }
  throw new Error("Unknown predictor")
}

export function decodeAttachment(stream: PDFRawStream) {
  const { dict, contents } = stream
  const filter = dict.lookup(Filter)
  const params = dict.lookup(DecodeParms)
  if (!(filter instanceof PDFArray && params instanceof PDFArray)) {
    return applyPredictor(decodePDFRawStream(stream).decode(), filter, params)
  }

  // Undo a predictor before feeding that filter's output into the next one.
  let bytes = contents
  for (let index = 0; index < filter.size(); index++) {
    const name = filter.lookup(index, PDFName)
    const options = params.lookup(index)
    const step = dict.context.obj({ Filter: name, DecodeParms: options })
    bytes = applyPredictor(
      decodePDFRawStream(PDFRawStream.of(step, bytes)).decode(),
      name,
      options
    )
  }
  return bytes
}
