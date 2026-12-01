import { useMemo, useState } from "react"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { ArrowDown, ArrowUp, Download, Route } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { mapFeatures, mergeGpx, type Source } from "./core/tracks"
import { selectStyle, type ToolProps } from "./messages"

export function MergePanel({
  sources,
  onMove,
  messages: m,
}: ToolProps & {
  sources: Source[]
  onMove: (from: number, to: number) => void
}) {
  const [single, setSingle] = useState(false)
  const features = useMemo(
    () => mapFeatures(sources.flatMap((source) => source.tracks)),
    [sources]
  )
  function download() {
    const xml = mergeGpx(sources, single ? m.mergedName : undefined)
    downloadBlob(new Blob([xml], { type: "application/gpx+xml" }), "merged.gpx")
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(17rem,1fr)_minmax(0,2fr)]">
      <Card className="min-w-0">
        <CardContent className="grid gap-4">
          <ol className="divide-y rounded-md border">
            {sources.map(({ id, name }, index) => (
              <li
                key={id}
                className="flex min-w-0 flex-wrap items-center gap-1 px-2 py-1.5"
              >
                <Route
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <span className="min-w-0 flex-1 basis-24 px-1 text-sm wrap-anywhere">
                  <bdi>{name}</bdi>
                </span>
                {sources.length > 1 && (
                  <div className="flex shrink-0 gap-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="min-h-10 min-w-10 sm:min-h-8 sm:min-w-8"
                      aria-label={`${m.earlier} ${name}`}
                      title={m.earlier}
                      disabled={index === 0}
                      onClick={() => onMove(index, index - 1)}
                    >
                      <ArrowUp aria-hidden="true" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="min-h-10 min-w-10 sm:min-h-8 sm:min-w-8"
                      aria-label={`${m.later} ${name}`}
                      title={m.later}
                      disabled={index === sources.length - 1}
                      onClick={() => onMove(index, index + 1)}
                    >
                      <ArrowDown aria-hidden="true" />
                    </Button>
                  </div>
                )}
              </li>
            ))}
          </ol>
          <label className="grid gap-1.5 text-sm font-medium">
            {m.mergeStyle}
            <select
              className={selectStyle}
              value={String(single)}
              onChange={(event) =>
                setSingle(event.currentTarget.value === "true")
              }
            >
              <option value="false">{m.separate}</option>
              <option value="true">{m.single}</option>
            </select>
          </label>
          <Button
            className="h-auto min-h-11 w-full py-1.5 whitespace-normal sm:min-h-8"
            onClick={download}
          >
            <Download aria-hidden="true" />
            {m.downloadMerged}
          </Button>
        </CardContent>
      </Card>
      <OfflineMap messages={m} features={features} />
    </div>
  )
}
