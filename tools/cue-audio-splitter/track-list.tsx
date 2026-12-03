import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Scissors } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { formatTime } from "./core/output"
import type { CueAlbum, TrackRange } from "./core/cue"
import type messages from "./messages/en.json"

export function TrackList({
  album,
  tracks,
  rate,
  format,
  pieces,
  busy,
  split,
  downloadZip,
  m,
}: {
  album: CueAlbum
  tracks: TrackRange[]
  rate: number
  format: string
  pieces: File[] | undefined
  busy: boolean
  split: () => void
  downloadZip: () => void
  m: typeof messages
}) {
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0 grow">
            <h2 id="cue-track-list" className="text-base font-semibold">
              {m.trackList}
            </h2>
            <p className="mt-1 text-sm wrap-anywhere text-muted-foreground">
              <bdi>
                {[album.title, album.artist, format]
                  .filter(Boolean)
                  .join(" · ")}
              </bdi>
            </p>
          </div>
          <Button
            type="button"
            className="min-h-11 w-full aria-disabled:opacity-50 sm:w-auto"
            aria-disabled={busy}
            onClick={pieces ? downloadZip : split}
          >
            {pieces ? (
              <Download aria-hidden="true" />
            ) : (
              <Scissors aria-hidden="true" />
            )}
            {pieces ? m.downloadAll : m.split}
          </Button>
        </div>
        <table
          className="w-full table-fixed text-sm"
          aria-labelledby="cue-track-list"
        >
          <thead className="border-y text-start text-xs text-muted-foreground">
            <tr>
              <th
                className="w-12 py-2 pe-2 text-start font-medium wrap-anywhere sm:w-16"
                scope="col"
              >
                {m.trackNumber}
              </th>
              <th className="py-2 pe-2 text-start font-medium" scope="col">
                {m.title}
              </th>
              <th
                className="w-[4.5rem] py-2 ps-2 text-end font-medium wrap-anywhere"
                scope="col"
              >
                {m.start}
              </th>
              <th
                className="w-[4.5rem] py-2 ps-2 text-end font-medium wrap-anywhere"
                scope="col"
              >
                {m.duration}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {tracks.map((track, index) => {
              const piece = pieces?.[index]
              return (
                <tr key={track.number}>
                  <td className="py-2 pe-2 tabular-nums">
                    {String(track.number).padStart(2, "0")}
                  </td>
                  <td className="py-2 pe-2" title={track.title}>
                    <bdi className="block wrap-anywhere">
                      {track.title || "—"}
                    </bdi>
                    {piece && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="-ms-2 mt-0.5 h-auto min-h-10 max-w-full justify-start whitespace-normal"
                        aria-label={`${m.download} ${piece.name}`}
                        onClick={() => downloadBlob(piece, piece.name)}
                      >
                        <Download aria-hidden="true" />
                        {m.download}
                      </Button>
                    )}
                  </td>
                  <td className="py-2 ps-2 text-end tabular-nums">
                    <bdi>{formatTime(track.start, rate)}</bdi>
                  </td>
                  <td className="py-2 ps-2 text-end tabular-nums">
                    <bdi>{formatTime(track.end - track.start, rate)}</bdi>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
