import { Button } from "@workspace/ui/components/ui/button"
import { Captions, Download, FileText } from "@workspace/ui/icons"
import type { Controls, VideoFormat } from "./types"

export const selectClass =
  "h-9 max-w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50"

export function ExportActions({
  messages: m,
  format,
  onFormat,
  onSrt,
  onTxt,
  txtDisabled,
  onVideo,
  timedDisabled,
}: {
  messages: Controls
  format: VideoFormat
  onFormat: (format: VideoFormat) => void
  onSrt: () => void
  onTxt: () => void
  txtDisabled: boolean
  onVideo: () => void
  timedDisabled: boolean
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={txtDisabled}
          onClick={onTxt}
        >
          <FileText aria-hidden="true" data-icon="inline-start" />
          {m.downloadTxt}
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={timedDisabled}
          onClick={onSrt}
        >
          <Download aria-hidden="true" data-icon="inline-start" />
          {m.downloadSrt}
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label={m.exportFormat}
          className={selectClass}
          value={format}
          disabled={timedDisabled}
          onChange={(event) =>
            onFormat(event.currentTarget.value === "mkv" ? "mkv" : "mp4")
          }
        >
          <option value="mp4">MP4</option>
          <option value="mkv">MKV</option>
        </select>
        <Button type="button" disabled={timedDisabled} onClick={onVideo}>
          <Captions aria-hidden />
          {m.exportVideo}
        </Button>
      </div>
    </div>
  )
}
