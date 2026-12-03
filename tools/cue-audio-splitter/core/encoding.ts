export const cueEncodings = [
  ["windows-1252", "Windows-1252"],
  ["gb18030", "GB18030"],
  ["big5", "Big5"],
  ["shift_jis", "Shift_JIS"],
  ["euc-kr", "EUC-KR"],
  ["windows-1251", "Windows-1251"],
] as const

export function decodeCue(bytes: ArrayBuffer, encoding: string) {
  const bom = new Uint8Array(bytes, 0, Math.min(2, bytes.byteLength))
  if (bom[0] === 0xff && bom[1] === 0xfe) {
    return { text: new TextDecoder("utf-16le").decode(bytes), legacy: false }
  }
  if (bom[0] === 0xfe && bom[1] === 0xff) {
    return { text: new TextDecoder("utf-16be").decode(bytes), legacy: false }
  }
  try {
    return {
      text: new TextDecoder("utf-8", { fatal: true }).decode(bytes),
      legacy: false,
    }
  } catch {
    return { text: new TextDecoder(encoding).decode(bytes), legacy: true }
  }
}
