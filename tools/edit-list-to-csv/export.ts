import { writeCsv } from "@workspace/record-csv"
import type { ClipList } from "./types"

const headings = [
  "sequence",
  "clip_name",
  "source_in",
  "source_out",
  "timeline_in",
  "timeline_out",
  "duration_seconds",
]

// Keep signed numeric lanes and exact FCPXML time values literal.
const escapeFormulae =
  /^(?:[\t\r\n]|\s*(?:[=@]|[+-](?!(?:\d+(?:\.\d+)?|\d+(?:\/\d+)?s)$)))/

export function clipListCsv({ format, rows }: ClipList) {
  const edl = format === "edl"
  return writeCsv(
    edl
      ? [
          ...headings,
          "event",
          "reel",
          "track",
          "edit",
          "duration_frames",
          "frame_rate",
          "source_timecode_mode",
          "timeline_timecode_mode",
        ]
      : [
          ...headings,
          "lane",
          "source_in_exact_seconds",
          "source_out_exact_seconds",
          "timeline_in_exact_seconds",
          "timeline_out_exact_seconds",
          "duration_exact_seconds",
        ],
    rows.map((row) => [
      row.sequence,
      row.clip,
      row.sourceIn,
      row.sourceOut,
      row.timelineIn,
      row.timelineOut,
      Number(row.duration.toFixed(6)),
      ...(edl
        ? [
            row.event!,
            row.reel!,
            row.track!,
            row.edit!,
            row.frames!,
            row.frameRate!,
            row.sourceMode!,
            row.timelineMode!,
          ]
        : [row.lane!, ...row.exact!.map((value) => value + "s")]),
    ]),
    escapeFormulae
  )
}
