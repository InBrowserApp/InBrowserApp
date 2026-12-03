import type { Metadata, MetricKey, Unit } from "./compare"
import { readSettings, settingKeys } from "./settings"
import { parseNumber, parseNumbers } from "./values"

const curaPrefix = ";SETTING_3 "

function seconds(text: string) {
  if (!/^(?:\d+\s*[dhms]\s*)+$/i.test(text)) return undefined
  const units = { d: 86400, h: 3600, m: 60, s: 1 }
  let value = 0
  for (const [, count, unit] of text.matchAll(/(\d+)\s*([dhms])/gi)) {
    value += Number(count) * units[unit!.toLowerCase() as keyof typeof units]
  }
  return Number.isSafeInteger(value) ? value : undefined
}

function put(output: Metadata, key: MetricKey, unit: Unit, value?: number) {
  if (value !== undefined && Number.isFinite(value))
    output[key] = { unit, values: [value] }
}

function parseCuraFilament(text: string, output: Metadata) {
  let total = 0
  let kind: "length" | "volume" | undefined
  for (const term of text.split(",")) {
    const match = /^(.*?)\s*(mm3|cm3|mm|m)$/i.exec(term.trim())
    if (!match) return
    const value = parseNumber(match[1]!)
    if (value === undefined) return
    const unit = match[2]!.toLowerCase()
    const next = unit.endsWith("3") ? "volume" : "length"
    if (kind && next !== kind) return
    kind = next
    total += unit.startsWith("mm") ? value / 1000 : value
  }
  if (kind === "length") put(output, "length", "meter", total)
  else put(output, "volume", "cm³", total)
}

const filamentUnits = [
  ["mm", "length", "meter", 0.001, "total filament length [mm]"],
  ["g", "mass", "gram", 1, "total filament weight [g]"],
  ["cm3", "volume", "cm³", 1, "total filament volume [cm3]"],
] as const

const metadataKeys = new Set([
  ...settingKeys,
  "model printing time",
  "estimated printing time (normal mode)",
  "total estimated time",
  "time",
  "print.time",
  "flavor",
  "material",
  "material2",
  "build_plate.initial_temperature",
  "filament used",
  "total filament volume [cm^3]",
  ...filamentUnits.flatMap(([token, , , , vendorKey]) => [
    vendorKey,
    `total filament used [${token}]`,
    `filament used [${token}]`,
  ]),
])

const curaExtruderKey =
  /^extruder_train\.(\d+)\.(material\.volume_used|initial_temperature)$/

function curaHeader(raw: Map<string, string>, output: Metadata) {
  const extruderTemps = new Map<number, number>()
  let volume = 0
  let hasVolume = false
  for (const [key, text] of raw) {
    const extruder = curaExtruderKey.exec(key)
    if (!extruder) continue
    const value = parseNumber(text)
    if (value === undefined) continue
    if (extruder[2] === "initial_temperature") {
      extruderTemps.set(Number(extruder[1]), value)
    } else {
      hasVolume = true
      volume += value
    }
  }
  if (raw.get("flavor")?.toLowerCase() === "ultigcode") {
    const volumes = [raw.get("material"), raw.get("material2")].map((entry) =>
      parseNumber(entry ?? "")
    )
    for (const amount of volumes) {
      if (amount === undefined) continue
      hasVolume = true
      volume += amount
    }
  }
  if (hasVolume) put(output, "volume", "cm³", volume / 1000)
  put(
    output,
    "firstBed",
    "°C",
    parseNumber(raw.get("build_plate.initial_temperature") ?? "")
  )
  if (extruderTemps.size) {
    const values = [...extruderTemps]
      .sort(([left], [right]) => left - right)
      .map(([, value]) => value)
    output.firstNozzle = { unit: "°C", values }
  }
}

function temperature(
  line: string,
  nozzleTargets: Set<number>,
  bedTargets: Set<number>
) {
  const match = /^(?:N\d+\s*)?M(104|109|140|190)(?=\s|[a-z]|$)([^;]*)/i.exec(
    line
  )
  if (!match) return
  const params = match[2]!.replace(/\([^)]*\)/g, "")
  const target =
    /S\s*(\+?\d+(?:\.\d*)?)/i.exec(params) ??
    /R\s*(\+?\d+(?:\.\d*)?)/i.exec(params)
  const value = target && parseNumber(target[1]!)
  if (value)
    (match[1] === "104" || match[1] === "109" ? nozzleTargets : bedTargets).add(
      value
    )
}

function metadataReader() {
  const raw = new Map<string, string>()
  const output: Metadata = {}
  const cura: string[] = []
  const nozzleTargets = new Set<number>()
  const bedTargets = new Set<number>()
  let sawCommand = false
  let binary = false

  return {
    line(text: string) {
      if (binary) return
      if (text.includes("\0")) {
        binary = true
        return
      }
      const line = text.trim()
      if (!line.startsWith(";")) {
        sawCommand ||= /^(?:N\d+\s*)?[GMT]\d+(?=\s|[a-z]|;|$)/i.test(line)
        temperature(line, nozzleTargets, bedTargets)
        return
      }
      if (line.startsWith(curaPrefix)) {
        cura.push(text.trimStart().slice(curaPrefix.length))
        return
      }
      const entry = /^;\s*([\w .()[\]^]+?)\s*([:=])\s*(.*?)\s*$/.exec(line)
      if (!entry) return
      const key = entry[1]!.toLowerCase()
      // OrcaSlicer writes LAYER_HEIGHT: for individual layers in the toolpath.
      if (key === "layer_height" && entry[2] === ":") return
      if (metadataKeys.has(key) || curaExtruderKey.test(key))
        raw.set(key, entry[3]!)
    },
    finish(): Metadata | undefined {
      if (binary) return undefined
      const time =
        raw
          .get("model printing time")
          ?.match(/;\s*total estimated time:\s*(.+)$/i)?.[1] ??
        raw.get("estimated printing time (normal mode)") ??
        raw.get("total estimated time")
      put(
        output,
        "time",
        "second",
        time
          ? seconds(time)
          : parseNumber(raw.get("time") ?? raw.get("print.time") ?? "")
      )

      curaHeader(raw, output)
      const curaFilament = raw.get("filament used")
      if (curaFilament) parseCuraFilament(curaFilament, output)
      for (const [unitToken, key, unit, factor, vendorKey] of filamentUnits) {
        const list =
          raw.get(vendorKey) ??
          raw.get(`total filament used [${unitToken}]`) ??
          raw.get(`filament used [${unitToken}]`)
        const values = list && parseNumbers(list)
        if (values)
          put(
            output,
            key,
            unit,
            values.reduce((sum, value) => sum + value, 0) * factor
          )
      }
      if (!output.volume) {
        const volume = raw.get("total filament volume [cm^3]")
        const values = volume && parseNumbers(volume)
        // Bambu/Orca serialize raw cubic millimeters under this label.
        if (values)
          put(
            output,
            "volume",
            "cm³",
            values.reduce((sum, value) => sum + value, 0) / 1000
          )
      }

      readSettings(raw, cura, output)
      if (nozzleTargets.size)
        output.nozzleTargets = {
          unit: "°C",
          values: [...nozzleTargets].sort((a, b) => a - b),
        }
      if (bedTargets.size)
        output.bedTargets = {
          unit: "°C",
          values: [...bedTargets].sort((a, b) => a - b),
        }
      return sawCommand || Object.keys(output).length ? output : undefined
    },
  }
}

export function parseGcode(text: string) {
  const reader = metadataReader()
  for (const line of text.split(/\r?\n/)) reader.line(line)
  return reader.finish()
}

export async function readGcode(file: Blob) {
  const reader = metadataReader()
  const stream = file.stream().pipeThrough(new TextDecoderStream()).getReader()
  let last = ""
  while (true) {
    const { value, done } = await stream.read()
    if (done) break
    const lines = (last + value).split(/\r?\n/)
    last = lines.pop()!
    for (const line of lines) reader.line(line)
  }
  reader.line(last)
  return reader.finish()
}
