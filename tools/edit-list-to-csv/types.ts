export type ClipRow = {
  sequence: string
  clip: string
  reel?: string
  track?: string
  lane?: string
  event?: string
  edit?: string
  sourceIn: string
  sourceOut: string
  timelineIn: string
  timelineOut: string
  duration: number
  frames?: number
  frameRate?: string
  sourceMode?: "DF" | "NDF"
  timelineMode?: "DF" | "NDF"
  exact?: readonly [string, string, string, string, string]
}

export type SkippedEntry = {
  label: string | number
  issue: "invalidTiming" | "unsupported" | "missingAsset"
}

export type ClipList = {
  format: "edl" | "fcpxml"
  rows: ClipRow[]
  skipped: SkippedEntry[]
}
