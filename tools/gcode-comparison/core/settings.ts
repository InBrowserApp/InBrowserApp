import type { Measurement, Metadata, MetricKey, Unit } from "./compare"
import { parseNumbers } from "./values"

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

const bedKeys = new Map([
  ["cool plate", "cool_plate_temp"],
  ["engineering plate", "eng_plate_temp"],
  ["high temp plate", "hot_plate_temp"],
  ["textured pei plate", "textured_plate_temp"],
  ["textured cool plate", "textured_cool_plate_temp"],
  ["supertack plate", "supertack_plate_temp"],
  ["3d effect plate", "effect_plate_temp"],
])

export const settingKeys = new Set<string>([
  ...Object.values(settings).flatMap(([, ...keys]) => keys),
  "curr_bed_type",
  ...Array.from(bedKeys.values()).flatMap((key) => [
    key,
    `${key}_initial_layer`,
  ]),
])
function getSetting(raw: string, unit: Unit): Measurement | undefined {
  const rateUnit = unit === "mm/s" && raw.endsWith("%") ? "%" : unit
  const values = parseNumbers(rateUnit === "%" ? raw.slice(0, -1).trim() : raw)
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
          if (match && settingKeys.has(match[1]!)) part[match[1]!] = match[2]!
        }
      }
      parts.push(part)
    }
  } catch {
    // The plain-text header remains usable if an embedded profile is incomplete.
  }
  return parts
}

export function readSettings(
  raw: Map<string, string>,
  cura: string[],
  output: Metadata
) {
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
  const plate = bedKeys.get(raw.get("curr_bed_type")?.toLowerCase() ?? "")
  if (plate) {
    const bed = getSetting(raw.get(plate) ?? "", "°C")
    const firstLayer = getSetting(raw.get(`${plate}_initial_layer`) ?? "", "°C")
    if (bed) output.bed = bed
    if (firstLayer) output.firstBed = firstLayer
  }
}
