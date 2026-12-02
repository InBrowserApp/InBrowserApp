const eof = new TextEncoder().encode("%%EOF")

function whitespace(byte: number) {
  // PDF white-space characters, including NUL padding at the end of a file.
  return (
    byte === 0 ||
    byte === 9 ||
    byte === 10 ||
    byte === 12 ||
    byte === 13 ||
    byte === 32
  )
}

function trimEnd(bytes: Uint8Array, end: number) {
  while (end > 0 && whitespace(bytes[end - 1]!)) end--
  return end
}

function hexDigit(byte: number) {
  if (byte >= 48 && byte <= 57) return byte - 48
  const lower = byte | 32
  return lower >= 97 && lower <= 102 ? lower - 87 : -1
}

function matchesContents(gap: Uint8Array, contents: Uint8Array) {
  if (gap[0] !== 60 || gap.at(-1) !== 62) return false

  let high = -1
  let offset = 0
  for (let index = 1; index < gap.length - 1; index++) {
    const byte = gap[index]!
    if (whitespace(byte)) continue
    const digit = hexDigit(byte)
    if (digit < 0) return false
    if (high < 0) {
      high = digit
    } else {
      if (high * 16 + digit !== contents[offset++]) return false
      high = -1
    }
  }

  // PDF hex strings can have an implicit zero as the last digit.
  if (high >= 0 && high * 16 !== contents[offset++]) return false
  return offset === contents.length
}

export function signedBytes(
  pdf: Uint8Array,
  range: number[],
  contents: Uint8Array
) {
  if (range.length !== 4 || !range.every(Number.isSafeInteger)) return
  const [start, before, after, length] = range as [
    number,
    number,
    number,
    number,
  ]
  if (
    start !== 0 ||
    before <= 0 ||
    after <= before ||
    length <= 0 ||
    length > pdf.length - after
  )
    return

  const end = after + length
  const revisionEnd = trimEnd(pdf, end)
  if (
    !eof.every((byte, index) => pdf[revisionEnd - eof.length + index] === byte)
  )
    return
  if (!matchesContents(pdf.subarray(before, after), contents)) return

  const data = new Uint8Array(before + length)
  data.set(pdf.subarray(0, before))
  data.set(pdf.subarray(after, end), before)
  return {
    data: data.buffer,
    wholeFile: trimEnd(pdf, pdf.length) === revisionEnd,
  }
}
