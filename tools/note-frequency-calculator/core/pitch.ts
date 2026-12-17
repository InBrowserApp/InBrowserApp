import { parseDecimalText } from "@workspace/localized-number"

export type Source = "note" | "midi" | "hz"
const names = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"]
const flats = ["", "D♭", "", "E♭", "", "", "G♭", "", "A♭", "", "B♭", ""]

function noteNumber(value: string) {
  const parts = /^([A-Ga-g])([#♯b♭]?)(-?\d)$/.exec(value.replace("−", "-"))
  if (!parts) return NaN
  const accidental = parts[2]
  const offset = !accidental
    ? 0
    : accidental === "b" || accidental === "♭"
      ? -1
      : 1
  return (
    12 * (Number(parts[3]) + 1) +
    names.indexOf(parts[1]!.toUpperCase()) +
    offset
  )
}

function decimal(text: string, lang: string) {
  if (text.length > 32 || /e/i.test(text)) return NaN
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind === "valid") return Number(parsed.value)
  // Accept a portable decimal point unless it could represent local grouping.
  if (parseDecimalText(text, lang).kind === "valid") return NaN
  return /^\d*\.\d+$/.test(text) ? Number(text) : NaN
}

export function calculate(
  source: Source,
  raw: string,
  reference: string,
  lang: string
) {
  const value = raw.trim().normalize("NFKC")
  const a4 = decimal(reference.trim().normalize("NFKC"), lang)
  if (!(a4 >= 400 && a4 <= 480)) return { error: "refError" } as const
  if (!value) return {}
  const frequency =
    source === "hz" ? decimal(value.replace(/hz$/i, "").trimEnd(), lang) : 0
  const position =
    source === "hz"
      ? 69 + 12 * Math.log2(frequency / a4)
      : source === "note"
        ? noteNumber(value)
        : decimal(value, lang)
  const midi = source === "hz" ? Math.round(position) : position
  if (!Number.isInteger(midi) || midi < 0 || midi > 127) {
    return {
      error:
        source === "note"
          ? "noteError"
          : source === "midi"
            ? "midiError"
            : "hzError",
    } as const
  }
  const target = a4 * 2 ** ((midi - 69) / 12)
  const cents = Math.round((position - midi) * 10000) / 100
  const octave = Math.floor(midi / 12) - 1
  const note = names[midi % 12]! + octave
  const flat = flats[midi % 12]
  const label = flat ? note + " / " + flat + octave : note
  return {
    result: {
      midi,
      note,
      label,
      target,
      cents,
      frequency: frequency || target,
    },
  }
}
