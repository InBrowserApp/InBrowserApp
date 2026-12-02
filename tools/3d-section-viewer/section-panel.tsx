import { useEffect, useId, useRef, useState } from "react"
import { Plane } from "three"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  FlipHorizontal2,
  Scan,
  ScanLine,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import { createModelViewport } from "@workspace/ui/model-viewport"
import { axes, initialAxis, moveSection } from "./section"
import type { KeyboardEvent } from "react"
import type { OpenModel } from "@workspace/ui/model-viewer-loader"
import type { Messages } from "./client"

const arrows: Record<string, [number, number]> = {
  ArrowLeft: [0.14, 0],
  ArrowRight: [-0.14, 0],
  ArrowUp: [0, -0.14],
  ArrowDown: [0, 0.14],
}

export default function SectionPanel({
  model,
  messages: m,
  lang,
}: {
  model: OpenModel
  messages: Messages
  lang: string
}) {
  const canvas = useRef<HTMLDivElement>(null)
  const helpId = useId()
  const axisId = useId()
  const positionId = useId()
  const [plane] = useState(() => new Plane())
  const [axis, setAxis] = useState(() => initialAxis(model.size, model.zUp))
  const [position, setPosition] = useState(50)
  const [flipped, setFlipped] = useState(false)
  const [enabled, setEnabled] = useState(true)
  const [state, setState] = useState<
    ReturnType<typeof createModelViewport> | "error"
  >()
  const viewport = state === "error" ? undefined : state

  useEffect(() => {
    moveSection(
      plane,
      model.size,
      initialAxis(model.size, model.zUp),
      50,
      false
    )
    try {
      const view = createModelViewport(canvas.current!, model, plane)
      setState(view)
      return () => view.dispose()
    } catch {
      setState("error")
      return undefined
    }
  }, [model, plane])
  useEffect(() => {
    moveSection(plane, model.size, axis, position, flipped)
    viewport?.refresh()
  }, [axis, position, flipped, model.size, plane, viewport])
  useEffect(() => {
    viewport?.setSectionEnabled(enabled)
  }, [enabled, viewport])

  if (state === "error")
    return (
      <Alert variant="destructive" className="m-3 w-auto">
        <AlertDescription>{m.renderError}</AlertDescription>
      </Alert>
    )

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!viewport) return
    const direction = arrows[event.key]
    if (direction) {
      if (event.shiftKey) viewport.pan(direction[0] * 150, -direction[1] * 150)
      else viewport.rotate(...direction)
    } else if (event.key === "+" || event.key === "=") viewport.zoom(0.8)
    else if (event.key === "-" || event.key === "−") viewport.zoom(1.25)
    else return
    event.preventDefault()
  }

  const percent = new Intl.NumberFormat(lang, { style: "percent" }).format(
    position / 100
  )
  const controlsDisabled = !viewport || !enabled
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-auto">
      <div className="flex shrink-0 flex-wrap items-center gap-1 border-b px-2 py-1.5">
        <DocumentIconButton
          label={m.fit}
          disabled={!viewport}
          onClick={() => viewport?.fit()}
        >
          <Scan aria-hidden="true" />
        </DocumentIconButton>
        <DocumentIconButton
          label={m.zoomIn}
          disabled={!viewport}
          onClick={() => viewport?.zoom(0.8)}
        >
          <ZoomIn aria-hidden="true" />
        </DocumentIconButton>
        <DocumentIconButton
          label={m.zoomOut}
          disabled={!viewport}
          onClick={() => viewport?.zoom(1.25)}
        >
          <ZoomOut aria-hidden="true" />
        </DocumentIconButton>
        <Button
          size="sm"
          variant={enabled ? "secondary" : "ghost"}
          disabled={!viewport}
          aria-pressed={enabled}
          onClick={() => setEnabled(!enabled)}
        >
          <ScanLine aria-hidden="true" data-icon="inline-start" />
          {m.section}
        </Button>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-2 border-b px-3 py-2 sm:gap-x-5">
        <fieldset
          disabled={controlsDisabled}
          className="flex flex-wrap items-center gap-1 text-sm disabled:opacity-60 sm:gap-2"
        >
          <legend className="sr-only">{m.axis}</legend>
          <span aria-hidden="true" className="font-medium">
            {m.axis}
          </span>
          {axes.map((value) => (
            <label
              key={value}
              className="flex min-h-8 items-center gap-1.5 rounded-md border px-1.5 has-checked:border-primary has-checked:bg-muted sm:px-2"
            >
              <input
                type="radio"
                name={axisId}
                checked={axis === value}
                onChange={() => setAxis(value)}
                className="accent-primary"
              />
              {value.toUpperCase()}
            </label>
          ))}
        </fieldset>
        <Button
          size="sm"
          variant={flipped ? "secondary" : "outline"}
          disabled={controlsDisabled}
          aria-pressed={flipped}
          onClick={() => setFlipped(!flipped)}
        >
          <FlipHorizontal2 aria-hidden="true" data-icon="inline-start" />
          {m.flip}
        </Button>
        <div className="flex min-w-38 basis-full flex-wrap items-center gap-2 text-sm sm:flex-1">
          <label htmlFor={positionId} className="font-medium">
            {m.position}
          </label>
          <input
            id={positionId}
            type="range"
            min="0"
            max="100"
            dir="ltr"
            disabled={controlsDisabled}
            value={position}
            aria-valuetext={percent}
            onChange={(event) => setPosition(event.target.valueAsNumber)}
            className="h-8 min-w-16 flex-1 accent-primary"
          />
          <output
            htmlFor={positionId}
            className="min-w-10 text-end tabular-nums"
            aria-hidden="true"
          >
            {percent}
          </output>
        </div>
      </div>
      <div
        ref={canvas}
        role="region"
        aria-label={m.viewport}
        aria-describedby={helpId}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Shift+ArrowLeft Shift+ArrowRight Shift+ArrowUp Shift+ArrowDown"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The viewport supports camera navigation.
        tabIndex={0}
        dir="ltr"
        data-suppress-language-suggestion={Boolean(viewport) || undefined}
        className="relative h-[clamp(17rem,47dvh,37rem)] min-h-56 flex-auto touch-none overflow-hidden bg-slate-100 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring dark:bg-slate-900"
        onKeyDown={onKeyDown}
      />
      <div className="shrink-0 border-t px-3 py-2 text-xs text-muted-foreground">
        <p className="pointer-coarse:hidden">{m.controls}</p>
        <p className="hidden pointer-coarse:block">{m.touchControls}</p>
        <p id={helpId} className="sr-only">
          {m.keyboardControls}
        </p>
      </div>
    </div>
  )
}
