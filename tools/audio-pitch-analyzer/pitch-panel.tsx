import { useEffect, useMemo, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { pitchAtTime, pitchPlot, type PitchContour } from "./core/contour"

import type english from "./messages/en.json"

export default function PitchPanel({
  file,
  contour,
  lang,
  messages: m,
}: {
  file: File
  contour: PitchContour
  lang: string
  messages: typeof english
}) {
  const [url, setUrl] = useState("")
  const [seconds, setSeconds] = useState(0)
  const audio = useRef<HTMLAudioElement>(null)
  const graph = useMemo(() => pitchPlot(contour), [contour])
  const frequency = pitchAtTime(contour, seconds)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })

  useEffect(() => {
    const next = URL.createObjectURL(file)
    setUrl(next)
    return () => URL.revokeObjectURL(next)
  }, [file])

  useEffect(() => {
    const media = audio.current
    return () => media?.pause()
  }, [url])

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.chart}</h2>
          {graph && (
            <p className="text-sm text-muted-foreground">
              <bdi>{number.format(seconds)} s</bdi>
              {" · "}
              {Number.isFinite(frequency) ? (
                <bdi>{number.format(frequency)} Hz</bdi>
              ) : (
                m.pitchGap
              )}
            </p>
          )}
        </div>
        {graph ? (
          <figure dir="ltr" className="space-y-2">
            <p className="text-xs text-muted-foreground">{m.frequency}</p>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-xs text-muted-foreground">
              <div
                className="flex flex-col justify-between py-0.5 text-end"
                aria-hidden="true"
              >
                {graph.ticks.map((tick) => (
                  <bdi key={tick}>{number.format(tick)}</bdi>
                ))}
              </div>
              <div className="relative h-52 rounded-md border bg-muted/25 sm:h-60">
                {graph.ticks.slice(1, -1).map((tick, index) => (
                  <div
                    key={tick}
                    className="absolute inset-x-0 border-t"
                    style={{ top: `${(index + 1) * 25}%` }}
                    aria-hidden="true"
                  />
                ))}
                <svg
                  role="img"
                  aria-label={`${m.chart}. ${m.frequency}. ${m.time}.`}
                  viewBox="0 -3 1000 246"
                  preserveAspectRatio="none"
                  className="absolute size-full overflow-visible text-primary"
                >
                  <path
                    d={graph.path}
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  <line
                    x1={Math.min(1000, (seconds * 1000) / contour.duration)}
                    x2={Math.min(1000, (seconds * 1000) / contour.duration)}
                    y1="0"
                    y2="240"
                    stroke="currentColor"
                    strokeOpacity=".45"
                    strokeDasharray="4 3"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
              <div
                className="col-start-2 flex justify-between"
                aria-hidden="true"
              >
                {[0, 0.25, 0.5, 0.75, 1].map((fraction) => (
                  <bdi key={fraction}>
                    {number.format(contour.duration * fraction)}
                  </bdi>
                ))}
              </div>
            </div>
            <figcaption className="text-center text-xs text-muted-foreground">
              {m.time}
            </figcaption>
          </figure>
        ) : (
          <p className="text-sm text-muted-foreground">{m.noPitch}</p>
        )}
        {url && (
          // oxlint-disable-next-line jsx-a11y/media-has-caption -- Playback of user-selected or recorded audio.
          <audio
            ref={audio}
            aria-label={m.playback}
            src={url}
            controls
            preload="metadata"
            className="w-full"
            onTimeUpdate={(event) =>
              setSeconds(event.currentTarget.currentTime)
            }
          />
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
