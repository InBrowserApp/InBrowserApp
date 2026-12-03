import { useEffect, useMemo, useRef, useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Slider } from "@workspace/ui/components/ui/slider"
import { Pause, Play, Scan, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import { createModelViewport } from "@workspace/ui/model-viewport"
import type { Motion } from "./motion"
import type { Messages } from "./types"

const arrows: Record<string, [number, number]> = {
  ArrowLeft: [0.14, 0],
  ArrowRight: [-0.14, 0],
  ArrowUp: [0, -0.14],
  ArrowDown: [0, 0.14],
}

export default function Player({
  motion,
  lang,
  messages: m,
}: {
  motion: Motion
  lang: string
  messages: Messages
}) {
  const host = useRef<HTMLDivElement>(null)
  const activeFrame = useRef(0)
  const frameRequest = useRef<number>(undefined)
  const [frame, setFrame] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [viewport, setViewport] = useState<
    ReturnType<typeof createModelViewport> | "error"
  >()
  const format = useMemo(
    () => new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }),
    [lang]
  )
  useEffect(() => {
    try {
      const view = createModelViewport(host.current!, motion)
      setViewport(view)
      return () => {
        if (frameRequest.current !== undefined) {
          cancelAnimationFrame(frameRequest.current)
          frameRequest.current = undefined
        }
        view.dispose()
      }
    } catch {
      setViewport("error")
      return
    }
  }, [motion])

  if (viewport === "error") {
    return (
      <Alert variant="destructive">
        <AlertDescription>{m.renderError}</AlertDescription>
      </Alert>
    )
  }

  const show = (index: number) => {
    activeFrame.current = index
    motion.pose(index)
    viewport?.refresh()
    setFrame(index)
  }

  function pause() {
    if (frameRequest.current === undefined) return
    cancelAnimationFrame(frameRequest.current)
    frameRequest.current = undefined
    setPlaying(false)
  }

  function togglePlayback() {
    if (frameRequest.current !== undefined) {
      pause()
      return
    }
    const start = performance.now()
    const first = activeFrame.current
    const frameMs = motion.frameTime * 1000
    function tick(now: number) {
      const offset = Math.floor(Math.max(0, now - start) / frameMs)
      const next = (first + offset) % motion.frames
      if (next !== activeFrame.current) show(next)
      frameRequest.current = requestAnimationFrame(tick)
    }
    frameRequest.current = requestAnimationFrame(tick)
    setPlaying(true)
  }

  const position = m.frame
    .replace("{current}", format.format(frame + 1))
    .replace("{total}", format.format(motion.frames))

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center gap-1 border-b px-2 py-1">
        <DocumentIconButton label={m.fit} onClick={() => viewport?.fit()}>
          <Scan aria-hidden="true" />
        </DocumentIconButton>
        <DocumentIconButton
          label={m.zoomIn}
          onClick={() => viewport?.zoom(0.8)}
        >
          <ZoomIn aria-hidden="true" />
        </DocumentIconButton>
        <DocumentIconButton
          label={m.zoomOut}
          onClick={() => viewport?.zoom(1.25)}
        >
          <ZoomOut aria-hidden="true" />
        </DocumentIconButton>
      </div>
      <div
        ref={host}
        dir="ltr"
        role="region"
        aria-label={m.reader}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
        className="relative min-h-48 flex-1 cursor-grab touch-none bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset active:cursor-grabbing"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The preview supports keyboard rotation.
        tabIndex={0}
        onKeyDown={(event) => {
          const direction = arrows[event.key]
          if (!viewport || !direction) return
          event.preventDefault()
          viewport.rotate(...direction)
        }}
      />
      <div className="shrink-0 space-y-1 border-t px-3 py-2">
        <div className="flex flex-wrap justify-between gap-x-3 text-sm tabular-nums">
          <span>{position}</span>
          <span className="text-muted-foreground">
            {m.frameRate.replace("{rate}", format.format(1 / motion.frameTime))}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Button
            size="sm"
            type="button"
            variant="outline"
            disabled={!viewport || motion.frames < 2}
            onClick={togglePlayback}
          >
            {playing ? (
              <Pause aria-hidden="true" />
            ) : (
              <Play aria-hidden="true" />
            )}
            {playing ? m.pause : m.play}
          </Button>
          <Slider
            className="h-8 min-w-0 flex-1"
            dir="ltr"
            aria-label={m.timeline}
            aria-valuetext={position}
            max={Math.max(1, motion.frames - 1)}
            value={[frame]}
            disabled={motion.frames < 2}
            onPointerDown={pause}
            onValueChange={([index]) => {
              pause()
              show(index!)
            }}
          />
        </div>
      </div>
    </div>
  )
}
