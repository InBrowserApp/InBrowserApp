import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Film,
  Pause,
  Play,
  Plus,
  Trash2,
} from "@workspace/ui/icons"
import { checkerboard, SpriteThumbnail } from "./artwork"
import { MAX_FPS, MAX_FRAMES, type FrameAction, type Project } from "./project"
import type { Messages } from "./messages"

const ACTIONS = [
  ["duplicate", Copy],
  ["earlier", ChevronLeft],
  ["later", ChevronRight],
  ["deleteFrame", Trash2],
] as const

export function Timeline({
  project,
  index,
  numbers,
  messages: m,
  onSelect,
  onAction,
}: {
  project: Project
  index: number
  numbers: Intl.NumberFormat
  messages: Messages
  onSelect: (id: number) => void
  onAction: (action: FrameAction) => void
}) {
  const rail = useRef<HTMLDivElement>(null)
  const selected = useRef<HTMLButtonElement>(null)
  const { frames, palette, width, height } = project
  const disabled = {
    duplicate: frames.length === MAX_FRAMES,
    earlier: index === 0,
    later: index === frames.length - 1,
    deleteFrame: frames.length === 1,
  }

  useEffect(() => {
    const list = rail.current!
    const cell = selected.current!.getBoundingClientRect()
    const bounds = list.getBoundingClientRect()
    list.scrollLeft +=
      Math.min(0, cell.left - bounds.left) +
      Math.max(0, cell.right - bounds.right)
  }, [index, frames.length])

  return (
    <section className="min-w-0 rounded-xl border" aria-label={m.frames}>
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b px-3 py-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Film aria-hidden="true" className="size-4 text-muted-foreground" />
          {m.frames}
        </h2>
        <div className="flex flex-wrap items-center gap-1">
          <Button
            variant="outline"
            size="sm"
            className="min-h-9"
            onClick={() => onAction("addFrame")}
            disabled={frames.length === MAX_FRAMES}
          >
            <Plus aria-hidden="true" /> {m.addFrame}
          </Button>
          {ACTIONS.map(([action, Icon]) => (
            <Button
              key={action}
              variant="ghost"
              size="icon"
              className="size-9"
              aria-label={m[action]}
              title={m[action]}
              onClick={() => onAction(action)}
              disabled={disabled[action]}
            >
              <Icon
                aria-hidden="true"
                className={
                  action === "earlier" || action === "later"
                    ? "rtl:rotate-180"
                    : undefined
                }
              />
            </Button>
          ))}
        </div>
      </div>
      <div ref={rail} className="flex gap-2 overflow-x-auto px-3 py-2.5">
        {frames.map(({ id, cells }, position) => (
          <button
            type="button"
            key={id}
            ref={position === index ? selected : undefined}
            aria-label={m.frame.replace(
              "{number}",
              numbers.format(position + 1)
            )}
            aria-pressed={position === index}
            className="grid w-16 shrink-0 justify-items-center gap-1 rounded-lg border p-1 text-xs tabular-nums hover:bg-muted focus-visible:outline-2 aria-pressed:border-foreground aria-pressed:bg-muted sm:w-18"
            onClick={() => onSelect(id)}
          >
            <span
              className={`block size-12 overflow-hidden rounded-md ${checkerboard}`}
            >
              <SpriteThumbnail
                cells={cells}
                width={width}
                height={height}
                palette={palette}
              />
            </span>
            {numbers.format(position + 1)}
          </button>
        ))}
      </div>
    </section>
  )
}

export function AnimationPreview({
  project,
  activeIndex,
  numbers,
  messages: m,
  onFps,
}: {
  project: Project
  activeIndex: number
  numbers: Intl.NumberFormat
  messages: Messages
  onFps: (fps: number) => void
}) {
  const { width, height, palette, fps, frames } = project
  const active = frames[activeIndex]!
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState({
    index: activeIndex,
    anchor: active.id,
  })
  const running = playing && frames.length > 1
  const index =
    running || position.anchor === active.id
      ? position.index % frames.length
      : activeIndex
  const frame = frames[index]!
  const Icon = running ? Pause : Play

  useEffect(() => {
    if (!running) {
      if (playing) setPlaying(false)
      return
    }
    const timer = window.setInterval(() => {
      setPosition((previous) => ({
        ...previous,
        index: (previous.index + 1) % frames.length,
      }))
    }, 1000 / fps)
    return () => window.clearInterval(timer)
  }, [running, playing, frames.length, fps])

  return (
    <section className="min-w-0 rounded-xl border" aria-label={m.preview}>
      <h2 className="border-b px-3 py-2.5 text-sm font-semibold">
        {m.preview}
      </h2>
      <div
        className="flex justify-center bg-muted/45 p-3"
        data-preview-frame={index + 1}
      >
        <div
          className={`size-32 overflow-hidden rounded-lg border md:size-36 ${checkerboard}`}
        >
          <SpriteThumbnail
            cells={frame.cells}
            width={width}
            height={height}
            palette={palette}
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t p-2.5">
        <Button
          variant="outline"
          size="icon"
          type="button"
          disabled={frames.length < 2}
          title={running ? m.pause : m.play}
          aria-label={running ? m.pause : m.play}
          onClick={() => {
            setPosition({ index, anchor: active.id })
            setPlaying(!running)
          }}
        >
          <Icon aria-hidden="true" />
        </Button>
        <label className="flex min-w-0 items-center gap-2 text-xs font-medium">
          {m.fps}
          <select
            value={fps}
            onChange={(event) => onFps(Number(event.currentTarget.value))}
            className="h-9 shrink-0 rounded-md border bg-background px-1.5 text-sm tabular-nums focus-visible:outline-ring"
          >
            {Array.from({ length: MAX_FPS }, (_, i) => (
              <option key={i} value={i + 1}>
                {numbers.format(i + 1)}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  )
}
