import { useCallback, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ChevronLeft,
  ChevronRight,
  Eraser,
  FlipVertical2 as Mirror,
  Maximize2,
  Pause,
  Play,
  SkipBack,
  Sparkles,
  X,
} from "@workspace/ui/icons"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"

import { usePlayback } from "./use-playback"
import type English from "./messages/en.json"

const control =
  "size-11 rounded-full hover:bg-white/15 hover:text-white focus-visible:ring-white/80 dark:hover:bg-white/15 aria-pressed:bg-amber-400 aria-pressed:text-black"

export default function OnlineTeleprompter({
  language,
  messages: m,
}: Readonly<{ language: string; messages: typeof English }>) {
  const id = useId()
  const [script, setScript] = useState("")
  const text = script.trim()
  // A draft can be pasted into the server-rendered editor before hydration.
  const readDraft = useCallback((input: HTMLTextAreaElement | null) => {
    if (input) setScript(input.value)
  }, [])
  const [size, setSize] = useState<number>()
  const [speed, setSpeed] = useState(5)
  const [mirror, setMirror] = useState(false)
  const fontSize = size ?? 48
  const fullscreen = useFullscreenDialog()
  const reader = usePlayback(speed, fontSize)
  const Action = script ? Eraser : Sparkles
  const Playback = reader.playing ? Pause : Play
  const playbackLabel = reader.playing ? m.pause : m.play

  return (
    <div className="grid gap-3 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label htmlFor={id} className="text-base">
          {m.script}
        </Label>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => setScript(script ? "" : m.sample)}
        >
          <Action data-icon="inline-start" />
          {script ? m.clear : m.example}
        </Button>
      </div>
      <Textarea
        id={id}
        ref={readDraft}
        autoComplete="off"
        dir={script ? "auto" : undefined}
        placeholder={m.placeholder}
        value={script}
        onChange={(event) => setScript(event.currentTarget.value)}
        className="field-sizing-fixed h-52 resize-y p-3 text-base leading-relaxed sm:h-64 md:text-base"
      />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          type="button"
          className="h-auto min-h-11 max-w-full px-4 whitespace-normal sm:max-w-1/2"
          disabled={!text}
          onClick={(event) => {
            if (size === undefined && window.innerWidth < 640) setSize(32)
            fullscreen.open(event.currentTarget)
            reader.restart()
          }}
        >
          <Maximize2 data-icon="inline-start" />
          {m.open}
        </Button>
      </div>
      <dialog
        ref={fullscreen.dialog}
        aria-label={m.reader}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none overflow-hidden border-0 bg-black p-0 text-white"
        onCancel={fullscreen.cancel}
        onClose={reader.pause}
      >
        <div
          ref={fullscreen.surface}
          className="flex size-full flex-col bg-black text-white"
        >
          <div
            className="relative min-h-0 flex-1 leading-[1.5]"
            style={{ fontSize }}
          >
            <div
              ref={reader.viewport}
              role="region"
              aria-label={m.script}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard scrolling and the space bar operate on the script.
              tabIndex={0}
              className="h-full [scrollbar-width:none] overflow-y-auto overscroll-contain mask-y-from-90% px-7 [overflow-anchor:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white/60 sm:px-12"
              onScroll={reader.rememberPosition}
              onWheel={reader.pause}
              onPointerDown={reader.pause}
              onKeyDown={(event) => {
                if (event.key === " ") {
                  event.preventDefault()
                  if (!event.repeat) reader.toggle()
                } else if (
                  [
                    "ArrowUp",
                    "ArrowDown",
                    "Home",
                    "End",
                    "PageUp",
                    "PageDown",
                  ].includes(event.key)
                )
                  reader.pause()
              }}
            >
              <div className="h-[30%]" />
              <div
                dir="auto"
                ref={reader.text}
                className="mx-auto max-w-[22em] font-medium [overflow-wrap:anywhere] whitespace-pre-wrap [unicode-bidi:plaintext]"
                style={{ transform: mirror ? "scaleX(-1)" : undefined }}
              >
                {text}
              </div>
              <div className="h-[calc(70%_-_0.75em)]" />
            </div>
            <div
              ref={reader.marker}
              aria-hidden="true"
              dir="ltr"
              className="pointer-events-none absolute inset-x-0 top-[30%] mx-auto flex h-[1.5em] max-w-[calc(22em_+_5rem)] items-center justify-between text-amber-400"
            >
              <ChevronRight className="size-6 sm:size-9" />
              <ChevronLeft className="size-6 sm:size-9" />
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-x-6 gap-y-2 overflow-y-auto border-t border-white/15 bg-neutral-950 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:flex-row sm:px-5 sm:pt-3">
            <div className="flex items-center gap-3 sm:gap-1">
              <Button
                type="button"
                size="icon"
                className="size-12 rounded-full bg-white text-black hover:bg-neutral-200 focus-visible:ring-white/80"
                aria-label={playbackLabel}
                title={playbackLabel}
                onClick={reader.toggle}
              >
                <Playback className="size-5 fill-current" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className={control}
                aria-label={m.restart}
                title={m.restart}
                onClick={reader.restart}
              >
                <SkipBack className="size-5" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className={control}
                aria-label={m.mirror}
                title={m.mirror}
                aria-pressed={mirror}
                onClick={() => setMirror(!mirror)}
              >
                <Mirror className="size-5" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className={control}
                aria-label={m.exit}
                title={m.exit}
                onClick={fullscreen.close}
              >
                <X className="size-5" />
              </Button>
            </div>
            <div className="grid w-full max-w-lg grid-cols-2 gap-5">
              <Setting
                label={m.speed}
                value={speed}
                min={1}
                max={10}
                language={language}
                onChange={setSpeed}
              />
              <Setting
                label={m.size}
                value={fontSize}
                min={20}
                max={72}
                language={language}
                onChange={setSize}
              />
            </div>
          </div>
        </div>
      </dialog>
    </div>
  )
}

function Setting({
  label,
  value,
  min,
  max,
  language,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  language: string
  onChange: (value: number) => void
}) {
  return (
    <label className="flex min-w-0 flex-col justify-end text-sm">
      <span className="flex items-end justify-between gap-1">
        {label}
        <span aria-hidden="true" className="text-neutral-300 tabular-nums">
          {value.toLocaleString(language)}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        className="h-8 w-full cursor-pointer accent-amber-400"
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
      />
    </label>
  )
}
