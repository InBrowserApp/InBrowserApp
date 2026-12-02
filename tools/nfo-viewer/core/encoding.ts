export const nfoEncodings = ["cp437", "utf-8", "utf-16le", "utf-16be"] as const
type DetectedEncoding = (typeof nfoEncodings)[number]
export type NfoEncoding = "auto" | DetectedEncoding

// Display the DOS graphics variants while preserving whitespace in the file.
const graphics = "\u0000☺☻♥♦♣♠•◘○◙♂♀♪♫☼►◄↕‼¶§▬↨↑↓→←∟↔▲▼"
const extended = [
  "ÇüéâäàåçêëèïîìÄÅ",
  "ÉæÆôöòûùÿÖÜ¢£¥₧ƒ",
  "áíóúñÑªº¿⌐¬½¼¡«»",
  "░▒▓│┤╡╢╖╕╣║╗╝╜╛┐",
  "└┴┬├─┼╞╟╚╔╩╦╠═╬╧",
  "╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀",
  "αßΓπΣσµτΦΘΩδ∞φε∩",
  "≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ ",
].join("")

function isDosControl(byte: number) {
  return byte > 0 && byte < 32 && byte !== 9 && byte !== 10 && byte !== 13
}

function decodeCp437(bytes: Uint8Array) {
  const end = bytes.at(-1) === 0x1a ? bytes.length - 1 : bytes.length
  const text = []
  for (const byte of bytes.subarray(0, end)) {
    if (byte >= 0x80) text.push(extended[byte - 0x80])
    else if (byte === 0x7f) text.push("⌂")
    else if (isDosControl(byte)) text.push(graphics[byte])
    else text.push(String.fromCharCode(byte))
  }
  return text.join("")
}

function utf16Encoding(bytes: Uint8Array) {
  const [first, second, third, fourth] = bytes
  // UTF-16 XML can also advertise its byte order in the initial "<?" sequence.
  if (
    (first === 0xff && second === 0xfe) ||
    (first === 0x3c && second === 0 && third === 0x3f && fourth === 0)
  )
    return "utf-16le"
  if (
    (first === 0xfe && second === 0xff) ||
    (first === 0 && second === 0x3c && third === 0 && fourth === 0x3f)
  )
    return "utf-16be"
  return undefined
}

export function decodeNfo(bytes: Uint8Array, selected: NfoEncoding) {
  const encoding = selected === "auto" ? utf16Encoding(bytes) : selected
  if (encoding) {
    return {
      encoding,
      text:
        encoding === "cp437"
          ? decodeCp437(bytes)
          : new TextDecoder(encoding).decode(bytes),
    }
  }
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return { encoding: "utf-8" as const, text: new TextDecoder().decode(bytes) }
  }
  if (
    bytes.every((byte) => byte < 128) &&
    bytes.some((byte) => byte === 127 || isDosControl(byte))
  ) {
    return { encoding: "cp437" as const, text: decodeCp437(bytes) }
  }
  try {
    return {
      encoding: "utf-8" as const,
      text: new TextDecoder("utf-8", { fatal: true }).decode(bytes),
    }
  } catch {
    return { encoding: "cp437" as const, text: decodeCp437(bytes) }
  }
}
