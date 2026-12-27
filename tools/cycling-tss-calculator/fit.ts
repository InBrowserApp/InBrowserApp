import FitParser from "fit-file-parser"

export type ImportResult =
  | { watts: number; milliseconds: number }
  | "invalid"
  | "missing"
  | "limit"
class Limit extends Error {}
export async function readRide(file: File): Promise<ImportResult> {
  if (file.size > 8 * 1024 * 1024) return "limit"
  let count = 0
  try {
    const [part] = await new FitParser({
      strict: true,
      force: false,
      nativeFieldsOnly: true,
      maxFiles: 1,
      onMessage() {
        if (++count > 500000) throw new Limit()
      },
    }).parseFilesAsync(await file.arrayBuffer())
    const sessions = part?.sessions
    if (part?.file_ids?.[0]?.type !== "activity" || sessions?.length !== 1)
      return "invalid"
    const {
      sport,
      normalized_power: watts,
      total_timer_time: seconds,
    } = sessions[0]!
    if (sport !== "cycling") return "invalid"
    if (
      !watts ||
      watts < 1 ||
      watts > 9999 ||
      !Number.isInteger(watts) ||
      !seconds ||
      !Number.isFinite(seconds) ||
      seconds <= 0
    )
      return "missing"
    return { watts, milliseconds: Math.round(seconds * 1000) }
  } catch (error) {
    return error instanceof Limit ? "limit" : "invalid"
  }
}
