import { fontKind, readMappedUnicode, readSfnt } from "@workspace/font-data"
import { decodeFont } from "@workspace/font-data/decode"

type Axis = {
  tag: string
  name: string
  min: number
  default: number
  max: number
}

const windowsLanguages: Record<string, number> = {
  ar: 1,
  de: 7,
  en: 9,
  es: 10,
  fr: 12,
  he: 13,
  it: 16,
  ja: 17,
  ko: 18,
  nl: 19,
  no: 20,
  pl: 21,
  pt: 22,
  ru: 25,
  sv: 29,
  th: 30,
  tr: 31,
  id: 33,
  vi: 42,
  hi: 57,
  ms: 62,
}

function readNames(table: DataView | undefined, locale: string) {
  const names = new Map<number, { score: number; value: string }>()
  if (!table || table.byteLength < 6) return names
  const view = table
  const nameCount = table.getUint16(2)
  const storageOffset = table.getUint16(4)
  const utf16 = new TextDecoder("utf-16be")
  const roman = new TextDecoder("macintosh")
  const localeTag = locale.toLowerCase()
  const language = locale.split("-")[0]!
  const languagePrefix =
    locale === "zh-CN" ? "zh-hans" : locale === "zh-TW" ? "zh-hant" : language
  const tagOffset = 6 + nameCount * 12
  function readString(record: number, decoder: TextDecoder) {
    if (record + 4 > view.byteLength) return ""
    const length = view.getUint16(record)
    const offset = storageOffset + view.getUint16(record + 2)
    if (offset + length > view.byteLength) return ""
    return decoder
      .decode(new Uint8Array(view.buffer, view.byteOffset + offset, length))
      .replaceAll("\0", "")
      .trim()
  }
  function languageTag(id: number) {
    const offset = tagOffset + 2 + (id - 0x8000) * 4
    if (id < 0x8000 || view.getUint16(0) !== 1 || offset + 4 > storageOffset)
      return ""
    return readString(offset, utf16).toLowerCase()
  }
  for (
    let record = 6;
    record + 12 <= Math.min(tagOffset, table.byteLength);
    record += 12
  ) {
    const platform = table.getUint16(record)
    const encoding = table.getUint16(record + 2)
    const id = table.getUint16(record + 4)
    const name = table.getUint16(record + 6)
    const unicode =
      platform === 0 || (platform === 3 && [0, 1, 10].includes(encoding))
    if (!unicode && !(platform === 1 && encoding === 0)) continue
    const tag = languageTag(id)
    const selectedWindowsLanguage =
      locale === "zh-CN"
        ? id === 0x0804 || id === 0x1004
        : locale === "zh-TW"
          ? id === 0x0404 || id === 0x0c04 || id === 0x1404
          : (id & 0x3ff) === windowsLanguages[language]
    const matching = tag
      ? tag === localeTag ||
        tag === language ||
        tag === languagePrefix ||
        tag.startsWith(languagePrefix + "-")
      : platform === 3 && selectedWindowsLanguage
    const english =
      tag === "en" ||
      tag.startsWith("en-") ||
      (platform === 3 && (id & 0x3ff) === 9) ||
      (platform === 1 && id === 0)
    const score = (matching ? 4 : english ? 2 : 0) + (unicode ? 1 : 0)
    if ((names.get(name)?.score ?? -1) >= score) continue
    const value = readString(record + 8, unicode ? utf16 : roman)
    if (value) names.set(name, { score, value })
  }
  return names
}

function readAxes(
  table: DataView | undefined,
  name: (id: number) => string | undefined
) {
  const axes: Axis[] = []
  if (!table || table.byteLength < 16) return axes
  const start = table.getUint16(4)
  const count = table.getUint16(8)
  const size = table.getUint16(10)
  if (start < 16 || size < 20 || start + count * size > table.byteLength)
    return axes
  for (let index = 0; index < count; index++) {
    const offset = start + index * size
    if (table.getUint16(offset + 16) & 1) continue
    const tag = String.fromCharCode(
      ...new Uint8Array(table.buffer, table.byteOffset + offset, 4)
    )
    const min = table.getInt32(offset + 4) / 65536
    const initial = table.getInt32(offset + 8) / 65536
    const max = table.getInt32(offset + 12) / 65536
    if (
      /^[A-Za-z0-9][A-Za-z0-9 ]{3}$/.test(tag) &&
      min <= initial &&
      initial <= max
    ) {
      axes.push({
        tag,
        name: name(table.getUint16(offset + 18)) ?? tag,
        min,
        default: initial,
        max,
      })
    }
  }
  return axes
}

export async function inspectFont(input: Uint8Array, locale: string) {
  const format = fontKind(input).toUpperCase()
  const { tables } = readSfnt(await decodeFont(input))
  const cmap = tables.get("cmap")
  const glyphCount = tables.get("maxp")?.getUint16(4) ?? 0
  const names = readNames(tables.get("name"), locale)
  const name = (id: number) => names.get(id)?.value
  return {
    format,
    family: name(16) || name(1),
    style: name(17) || name(2),
    fullName: name(4),
    postScriptName: name(6),
    version: name(5),
    glyphCount,
    points: cmap ? readMappedUnicode(cmap, glyphCount) : new Uint32Array(),
    axes: readAxes(tables.get("fvar"), name),
  }
}

export type FontDetails = Awaited<ReturnType<typeof inspectFont>>
