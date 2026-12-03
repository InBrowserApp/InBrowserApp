import { writeCsv } from "@workspace/record-csv"
import { clock } from "@workspace/subtitles"
import type { checkSubtitles } from "./core/check"

type Report = ReturnType<typeof checkSubtitles>

export function displayTime(time: number | undefined) {
  return time === undefined ? "" : clock(time)
}

export function reportCsv({ issues }: Report) {
  return writeCsv(
    [
      "cue",
      "file_line",
      "start",
      "end",
      "issue",
      "observed",
      "limit",
      "subtitle_line",
      "related_cue",
    ],
    issues.map(({ cue, issue }) => [
      cue.number,
      cue.line,
      displayTime(cue.start),
      displayTime(cue.end),
      issue.kind,
      "value" in issue ? issue.value : "",
      "limit" in issue ? issue.limit : "",
      "textLine" in issue ? issue.textLine : "",
      "related" in issue ? issue.related : "",
    ])
  )
}
