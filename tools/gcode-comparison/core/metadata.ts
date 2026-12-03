import type { Measurement, Metadata, MetricKey, Unit } from "./compare"

const settings = {
  layerHeight: ["mm", "layer_height", "layer height"],
  firstNozzle: [
    "°C",
    "nozzle_temperature_initial_layer",
    "first_layer_temperature",
    "material_print_temperature_layer_0",
  ],
  nozzle: [
    "°C",
    "nozzle_temperature",
    "temperature",
    "material_print_temperature",
  ],
  firstBed: [
    "°C",
    "bed_temperature_initial_layer",
    "first_layer_bed_temperature",
    "material_bed_temperature_layer_0",
  ],
  bed: ["°C", "bed_temperature", "material_bed_temperature"],
  firstSpeed: [
    "mm/s",
    "initial_layer_speed",
    "first_layer_speed",
    "speed_print_layer_0",
    "speed_layer_0",
  ],
  printSpeed: ["mm/s", "print_speed", "speed_print"],
  outerSpeed: [
    "mm/s",
    "outer_wall_speed",
    "external_perimeter_speed",
    "speed_wall_0",
  ],
  innerSpeed: ["mm/s", "inner_wall_speed", "perimeter_speed", "speed_wall_x"],
  infillSpeed: ["mm/s", "sparse_infill_speed", "infill_speed", "speed_infill"],
} as const
const settingsKeys = new Set<string>(
  Object.values(settings).flatMap(([, ...keys]) => keys)
)
const curaPrefix = ";SETTING_3 "

function number(text: string) {
  if (!/^\+?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return undefined
  const value = Number(text)
  return Number.isFinite(value) ? value : undefined
}

function numbers(text: string) {
  const values = text.split(",").map((part) => number(part.trim()))
  return values.every((value) => value !== undefined) ? values : undefined
}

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

function getSetting(raw: string, unit: Unit): Measurement | undefined {
  const rateUnit = unit === "mm/s" && raw.endsWith("%") ? "%" : unit
  const values = numbers(rateUnit === "%" ? raw.slice(0, -1).trim() : raw)
  return values ? { unit: rateUnit, values } : undefined
}

function parseCuraProfile(chunks: string[]) {
  const parts: Record<string, string>[] = []
  if (!chunks.length) return parts
  try {
    // Cura escapes the serialized JSON a second time before splitting long lines.
    const data = JSON.parse(chunks.join("").replaceAll("\\\\", "\\")) as {
      global_quality?: unknown
      extruder_quality?: unknown
    }
    const extruders = Array.isArray(data?.extruder_quality)
      ? data.extruder_quality
      : []
    for (const profile of [data?.global_quality, ...extruders]) {
      const part: Record<string, string> = Object.create(null)
      let inValues = false
      if (typeof profile === "string") {
        for (const line of profile.split(/\r?\n/)) {
          if (line.startsWith("[")) inValues = line.trim() === "[values]"
          if (!inValues) continue
          const match = /^([a-z0-9_]+)\s*=\s*(.+)$/.exec(line.trim())
          if (match && settingsKeys.has(match[1]!)) part[match[1]!] = match[2]!
        }
      }
      parts.push(part)
    }
  } catch {
    // The plain-text header remains usable if an embedded profile is incomplete.
  }
  return parts
}

function parseCuraFilament(text: string, output: Metadata) {
  let total = 0
  let kind: "length" | "volume" | undefined
  for (const term of text.split(",")) {
    const match = /^(.*?)\s*(mm3|cm3|mm|m)$/i.exec(term.trim())
    if (!match) return
    const value = number(match[1]!)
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
  ...settingsKeys,
  "model printing time",
  "estimated printing time (normal mode)",
  "total estimated time",
  "time",
  "print.time",
  "filament used",
  "total filament volume [cm^3]",
  ...filamentUnits.flatMap(([token, , , , vendorKey]) => [
    vendorKey,
    `total filament used [${token}]`,
    `filament used [${token}]`,
  ]),
])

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
  const value = target && number(target[1]!)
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
      if (metadataKeys.has(key)) raw.set(key, entry[3]!)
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
          : number(raw.get("time") ?? raw.get("print.time") ?? "")
      )

      const curaFilament = raw.get("filament used")
      if (curaFilament) parseCuraFilament(curaFilament, output)
      for (const [unitToken, key, unit, factor, vendorKey] of filamentUnits) {
        const list =
          raw.get(vendorKey) ??
          raw.get(`total filament used [${unitToken}]`) ??
          raw.get(`filament used [${unitToken}]`)
        const values = list && numbers(list)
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
        const values = volume && numbers(volume)
        // Bambu/Orca serialize raw cubic millimeters under this label.
        if (values)
          put(
            output,
            "volume",
            "cm³",
            values.reduce((sum, value) => sum + value, 0) / 1000
          )
      }

      const [globalProfile, ...extruders] = parseCuraProfile(cura)
      for (const [key, [unit, ...aliases]] of Object.entries(settings)) {
        for (const alias of aliases) {
          const value = raw.get(alias) ?? globalProfile?.[alias]
          const global = value && getSetting(value, unit)
          const overrides = extruders.map(
            (profile) => profile[alias] && getSetting(profile[alias], unit)
          )
          const firstOverride = overrides.find(Boolean)
          if (
            firstOverride &&
            firstOverride.unit === unit &&
            overrides.every((entry) => !entry || entry.values.length === 1)
          ) {
            output[key as MetricKey] = {
              unit,
              values: overrides.map((entry) =>
                entry && entry.unit === unit
                  ? entry.values[0]!
                  : global && global.unit === unit
                    ? global.values[0]!
                    : null
              ),
            }
            break
          }
          if (global) {
            output[key as MetricKey] = global
            break
          }
        }
      }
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
