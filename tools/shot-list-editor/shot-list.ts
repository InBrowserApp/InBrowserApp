import { writeCsv } from "@workspace/record-csv"
import { readCsv } from "@workspace/record-csv/table"

export const textFields = ["scene", "shot", "size", "description"] as const
type TextField = (typeof textFields)[number]

type ShotDetails = Record<TextField, string> & { captured: boolean }
export type Shot = ShotDetails & { id: string }

const headers = [...textFields, "captured"] as const
const aliases = {
  scene: ["scene", "scene id", "scene number"],
  shot: ["shot", "shot id", "shot number"],
  size: ["size", "shot size", "framing"],
  description: ["description", "shot description", "notes", "action"],
  captured: ["captured", "filmed", "done"],
} satisfies Record<(typeof headers)[number], string[]>

const escapedField = /^(?:['\t\r\n]| *[=+\-@＝＋－＠])/

export function blankShot(id: string): Shot {
  return { id, scene: "", shot: "", size: "", description: "", captured: false }
}

export const initialShots = [blankShot("first-shot")]

export function hasShotDetails(shot: ShotDetails) {
  return shot.captured || textFields.some((field) => shot[field].trim() !== "")
}

export function moveShot(
  shots: readonly Shot[],
  id: string,
  direction: -1 | 1,
  withinStatus = false
) {
  const index = shots.findIndex((shot) => shot.id === id)
  const ordered = shots.slice()
  const shot = shots[index]
  if (!shot) return ordered
  for (
    let next = index + direction;
    next >= 0 && next < shots.length;
    next += direction
  ) {
    const candidate = shots[next]!
    if (!withinStatus || candidate.captured === shot.captured) {
      ordered[index] = candidate
      ordered[next] = shot
      break
    }
  }
  return ordered
}

function normalizeHeader(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, " ")
}

function decodeField(value: string) {
  return value.startsWith("'") && escapedField.test(value.slice(1))
    ? value.slice(1)
    : value
}

export function importShots(bytes: Uint8Array, name: string): ShotDetails[] {
  const document = readCsv(bytes, name)
  const firstRow = document.rows[0]
  const singleHeader =
    firstRow?.length === 1 ? normalizeHeader(firstRow[0]!) : ""
  // A separator in a one-column description is part of its text.
  const rows =
    document.format.delimiter !== "," &&
    !document.format.directive &&
    [...aliases.shot, ...aliases.description].includes(singleHeader)
      ? readCsv(bytes, name, ",").rows
      : document.rows
  const [header = [], ...records] = rows
  const keys = header.map(normalizeHeader)
  const indices = headers.map((field) =>
    aliases[field].map((key) => keys.indexOf(key)).filter((index) => index >= 0)
  )
  if (!indices[1]?.length && !indices[3]?.length)
    throw new Error("Missing shot or description column")

  return records.flatMap((record) => {
    if (!record.some((value) => value.trim())) return []
    if (record.slice(header.length).some((value) => value.trim()))
      throw new Error("Unexpected CSV columns")

    const [scene = "", shot = "", size = "", description = "", status = ""] =
      indices.map((matches) => {
        const values = matches.map((index) => record[index] ?? "")
        return decodeField(
          values.find((value) => value.trim()) ?? values[0] ?? ""
        )
      })
    const captured = status.trim().toLowerCase()
    if (!["", "false", "0", "no", "true", "1", "yes"].includes(captured))
      throw new Error("Invalid captured value")

    const row = {
      scene,
      shot,
      size,
      description,
      captured: ["true", "1", "yes"].includes(captured),
    }
    return hasShotDetails(row) ? [row] : []
  })
}

export function exportShots(shots: readonly Shot[]) {
  const records = shots
    .filter(hasShotDetails)
    .map(({ scene, shot, size, description, captured }) => [
      scene,
      shot,
      size,
      description,
      String(captured),
    ])
  return "\uFEFF" + writeCsv([...headers], records, escapedField)
}

export function readDraft(draft: unknown): Shot[] {
  if (!Array.isArray(draft)) throw new Error("Invalid shot list")
  const ids = new Set<string>()
  return draft.map((entry: unknown) => {
    if (!entry || typeof entry !== "object") throw new Error("Invalid shot")
    const { id, scene, shot, size, description, captured } =
      entry as Partial<Shot>
    if (
      typeof id !== "string" ||
      !id ||
      ids.has(id) ||
      typeof scene !== "string" ||
      typeof shot !== "string" ||
      typeof size !== "string" ||
      typeof description !== "string" ||
      typeof captured !== "boolean"
    )
      throw new Error("Invalid shot")
    ids.add(id)
    return { id, scene, shot, size, description, captured }
  })
}
