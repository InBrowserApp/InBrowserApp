const maxBytes = 65536
const binaryByte = Array.from({ length: 256 }, (_, i) =>
  i.toString(2).padStart(8, "0")
)

type Conversion = {
  text: string
  binary: string
  bits: number
  error?: "digits" | "incomplete" | "utf8" | "unicode" | "limit"
}

export function encode(text: string): Conversion {
  const invalid = { text, binary: "", bits: 0 }
  if (text.length > maxBytes) return { ...invalid, error: "limit" }
  if (/[\uD800-\uDFFF]/u.test(text)) return { ...invalid, error: "unicode" }
  const bytes = new TextEncoder().encode(text)
  if (bytes.length > maxBytes) return { ...invalid, error: "limit" }
  const binary = Array.from(bytes, (b) => binaryByte[b]).join(" ")
  return { text, binary, bits: bytes.length * 8 }
}

export function decode(binary: string): Conversion {
  const invalid = { binary, text: "", bits: 0 }
  // Bound separator-heavy pastes before allocating a second string.
  if (binary.length > maxBytes * 16) return { ...invalid, error: "limit" }
  const digits = binary.replace(/[ \t\r\n]/g, "")
  if (/[^01]/.test(digits)) return { ...invalid, error: "digits" }
  const bits = digits.length
  if (bits > maxBytes * 8) return { ...invalid, error: "limit" }
  if (bits % 8) return { ...invalid, bits, error: "incomplete" }
  const bytes = new Uint8Array(bits / 8)
  for (let i = 0; i < bits; i += 8)
    bytes[i / 8] = parseInt(digits.slice(i, i + 8), 2)
  try {
    // Preserve a leading U+FEFF and reject malformed sequences rather than substituting U+FFFD.
    const text = new TextDecoder("utf-8", {
      fatal: true,
      ignoreBOM: true,
    }).decode(bytes)
    return { text, binary, bits }
  } catch {
    return { ...invalid, bits, error: "utf8" }
  }
}
