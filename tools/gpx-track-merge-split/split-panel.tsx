import { useId, useMemo, useState } from "react"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { strToU8, zipSync } from "fflate"
import {
  mapFeatures,
  nearestCut,
  splitGpx,
  type Source,
  type Track,
} from "./core/tracks"
import { selectStyle, type ToolProps } from "./messages"

function SplitTrack({
  track,
  messages: m,
  lang,
}: ToolProps & { track: Track }) {
  const [style, setStyle] = useState(
    track.segments.length > 1 ? "segments" : "distance"
  )
  const [distance, setDistance] = useState(
    (track.distance / 2000).toPrecision(4)
  )
  const range = useId()
  const features = useMemo(() => mapFeatures([track]), [track])
  const canSplitSegments = track.segments.length > 1
  const canSplitDistance =
    track.distance > 0 &&
    track.segments.reduce((sum, segment) => sum + segment.points.length, 0) > 2
  const cut = useMemo(
    () =>
      style === "distance"
        ? nearestCut(track, Number(distance) * 1000)
        : undefined,
    [track, style, distance]
  )
  const geometry = cut && features[cut.segment]?.geometry
  const point =
    cut &&
    geometry &&
    (geometry.type === "Point"
      ? geometry.coordinates
      : geometry.coordinates[cut.index])
  const highlight = point && ([point[0]!, point[1]!] as const)
  const distanceFormat = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "kilometer",
    maximumFractionDigits: 4,
  })
  const number = new Intl.NumberFormat(lang)
  const parts = style === "segments" ? track.segments.length : cut ? 2 : 0

  function download() {
    const entries = splitGpx(track, cut).map(
      (xml, index) => [`part-${index + 1}.gpx`, strToU8(xml)] as const
    )
    const zip = zipSync(Object.fromEntries(entries), { level: 3 })
    downloadBlob(new Blob([zip], { type: "application/zip" }), "gpx-parts.zip")
  }

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(17rem,1fr)_minmax(0,2fr)]">
      <Card className="min-w-0">
        <CardContent className="grid gap-4">
          {canSplitSegments || canSplitDistance ? (
            <>
              <label className="grid gap-1.5 text-sm font-medium">
                {m.splitStyle}
                <select
                  className={selectStyle}
                  value={style}
                  onChange={(event) => setStyle(event.currentTarget.value)}
                >
                  <option value="segments" disabled={!canSplitSegments}>
                    {m.segments}
                  </option>
                  <option value="distance" disabled={!canSplitDistance}>
                    {m.distance}
                  </option>
                </select>
              </label>
              {style === "distance" && (
                <div className="grid gap-1.5">
                  <label className="grid gap-1.5 text-sm font-medium">
                    {m.distanceKm}
                    <Input
                      dir="ltr"
                      className="min-h-11 sm:min-h-0"
                      type="number"
                      min="0"
                      max={track.distance / 1000}
                      step="any"
                      value={distance}
                      aria-describedby={range}
                      aria-invalid={!cut}
                      onChange={(event) =>
                        setDistance(event.currentTarget.value)
                      }
                    />
                  </label>
                  <p id={range} className="text-xs text-muted-foreground">
                    <bdi>
                      {distanceFormat.format(0)} –{" "}
                      {distanceFormat.format(track.distance / 1000)}
                    </bdi>
                  </p>
                </div>
              )}
              {cut && (
                <p className="text-sm text-muted-foreground">
                  {m.splitAt}{" "}
                  <bdi className="font-medium text-foreground">
                    {distanceFormat.format(cut.point.distance / 1000)}
                  </bdi>
                </p>
              )}
              {parts > 1 && (
                <p className="text-sm text-muted-foreground">
                  {m.parts}{" "}
                  <bdi className="font-medium text-foreground">
                    {number.format(parts)}
                  </bdi>
                </p>
              )}
              <Button
                className="h-auto min-h-11 w-full whitespace-normal sm:min-h-0"
                disabled={parts < 2}
                onClick={download}
              >
                <Download aria-hidden="true" />
                {m.downloadParts}
              </Button>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.noSplit}</p>
          )}
        </CardContent>
      </Card>
      <OfflineMap messages={m} features={features} highlight={highlight} />
    </div>
  )
}

export function SplitPanel({
  sources,
  messages: m,
  lang,
}: ToolProps & { sources: Source[] }) {
  const tracks = sources.flatMap((source) =>
    source.tracks.map((track) => ({ track, filename: source.name }))
  )
  const [selected, setSelected] = useState(0)
  const number = new Intl.NumberFormat(lang)
  return (
    <div className="grid min-w-0 gap-3">
      {tracks.length > 1 && (
        <label className="grid min-w-0 gap-1.5 text-sm font-medium sm:max-w-96">
          {m.track}
          <select
            className={selectStyle}
            value={selected}
            onChange={(event) => setSelected(Number(event.currentTarget.value))}
          >
            {tracks.map(({ track, filename }, index) => (
              <option key={index} value={index} dir="auto">
                {track.name ||
                  m.unnamed.replace("{number}", number.format(index + 1))}{" "}
                · {filename}
              </option>
            ))}
          </select>
        </label>
      )}
      <SplitTrack
        key={selected}
        track={tracks[selected]!.track}
        messages={m}
        lang={lang}
      />
    </div>
  )
}
