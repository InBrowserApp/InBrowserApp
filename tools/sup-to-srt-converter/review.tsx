import { useEffect, useId, useMemo, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import { clock } from "@workspace/subtitles"

import { paintSubtitle } from "./bitmap"
import type { SubtitleTrack } from "./pgs"
import type messages from "./messages/en.json"

function SubtitleImage({
  track,
  index,
  m,
}: {
  track: SubtitleTrack
  index: number
  m: typeof messages
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [available, setAvailable] = useState(true)
  useEffect(() => {
    const target = canvas.current!
    const frame = track.image(index)
    setAvailable(Boolean(frame))
    if (!frame) return
    paintSubtitle(target, frame, 0)
  }, [track, index])

  return (
    <div className="flex min-h-28 items-center justify-center rounded-md bg-neutral-950 p-3 text-neutral-200">
      <canvas
        ref={canvas}
        role="img"
        aria-label={m.sourceImage}
        className="max-h-56 max-w-full object-contain"
        hidden={!available}
      />
      {!available && <p className="text-sm">{m.imageUnavailable}</p>}
    </div>
  )
}

export function Review({
  track,
  texts,
  busy,
  onText,
  lang,
  m,
}: {
  track: SubtitleTrack
  texts: Record<number, string>
  busy: boolean
  onText: (index: number, text: string) => void
  lang: string
  m: typeof messages
}) {
  const [position, setPosition] = useState(0)
  const id = useId()
  const options = useMemo(() => {
    const number = new Intl.NumberFormat(lang)
    return track.cues.map(({ index, start }, i) => (
      <option key={index} value={i}>
        {number.format(i + 1)} · {clock(start, ",")}
      </option>
    ))
  }, [lang, track])
  const cue = track.cues[position]!
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-base font-semibold">{m.review}</h2>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <label className="text-sm" htmlFor={`${id}-cue`}>
              {m.jump}
            </label>
            <select
              id={`${id}-cue`}
              className="min-h-10 max-w-full rounded-md border bg-background px-2 text-sm"
              value={position}
              onChange={(event) =>
                setPosition(Number(event.currentTarget.value))
              }
            >
              {options}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-y py-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-10"
            disabled={position === 0}
            onClick={() => setPosition(position - 1)}
          >
            <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
            {m.previous}
          </Button>
          <bdi className="order-last w-full text-center font-mono text-xs sm:order-none sm:w-auto">
            {clock(cue.start, ",")}
            {cue.end !== null && ` → ${clock(cue.end, ",")}`}
          </bdi>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-10"
            disabled={position === track.cues.length - 1}
            onClick={() => setPosition(position + 1)}
          >
            {m.next}
            <ChevronRight aria-hidden="true" className="rtl:rotate-180" />
          </Button>
        </div>
        {cue.end === null && (
          <p className="text-sm text-muted-foreground">{m.missingEnd}</p>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <SubtitleImage track={track} index={cue.index} m={m} />
          <label className="grid content-start gap-2 text-sm font-medium">
            {m.text}
            <Textarea
              readOnly={busy}
              rows={4}
              dir="auto"
              value={texts[position] ?? ""}
              onChange={(event) => onText(position, event.currentTarget.value)}
            />
          </label>
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
