import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 48 })
const h = new D("6.62607015e-34")
const hc = h.times(299792458)
const e = new D("1.602176634e-19")
const avogadro = new D("6.02214076e23")
export const groups = {
  wavelength: ["nm", "µm", "Å", "pm", "mm", "m"],
  energy: ["eV", "meV", "keV", "MeV", "J"],
  frequency: ["THz", "GHz", "MHz", "Hz"],
  wavenumber: ["cm⁻¹"],
  molar: ["kJ/mol"],
} as const
export type Unit = (typeof groups)[keyof typeof groups][number]
const meters = { nm: 1e-9, µm: 1e-6, Å: 1e-10, pm: 1e-12, mm: 1e-3, m: 1 }
const joules = {
  eV: e,
  meV: e.div(1000),
  keV: e.times(1000),
  MeV: e.times(1e6),
  J: 1,
  THz: h.times(1e12),
  GHz: h.times(1e9),
  MHz: h.times(1e6),
  Hz: h,
  "cm⁻¹": hc.times(100),
  "kJ/mol": new D(1000).div(avogadro),
}
function isLength(unit: Unit): unit is keyof typeof meters {
  return Object.hasOwn(meters, unit)
}
export function calculate(raw: string, unit: Unit, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    .replace("−", "-")
  if (!text || text.length > 64) return
  const parsed = parseDecimalText(
    lang === "ar" ? text.replace(".", "٫") : text,
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid") return
  const n = new D(parsed.value)
  if (!n.gt(0)) return
  const j = isLength(unit)
    ? hc.div(n.times(meters[unit]))
    : n.times(joules[unit])
  return {
    eV: j.div(e),
    J: j,
    "kJ/mol": j.times(avogadro).div(1000),
    nm: hc.div(j).times(1e9),
    THz: j.div(h).div(1e12),
    "cm⁻¹": j.div(hc).div(100),
  }
}
