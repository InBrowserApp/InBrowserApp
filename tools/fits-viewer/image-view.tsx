import { useEffect, useRef, useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Maximize2, ScanLine } from "@workspace/ui/icons"
import type { Frame, Messages } from "./types"

type Range = [number, number]
type Stretch = "linear" | "asinh"
const formatRange = ([low, high]: Range): [string, string] => [
  String(low),
  String(high),
]
const asinhDenominator = Math.asinh(8)

function drawImage(
  canvas: HTMLCanvasElement,
  frame: Frame,
  [low, high]: Range,
  stretch: Stretch
) {
  const context = canvas.getContext("2d")
  if (!context) return
  const image = context.createImageData(frame.width, frame.height)
  const scale = Number.isFinite(high - low) ? 1 : 0.5
  const span = high * scale - low * scale
  for (let i = 0; i < frame.values.length; i++) {
    const value = frame.values[i]!
    if (!Number.isFinite(value)) continue
    const light =
      span === 0
        ? 0.5
        : Math.max(0, Math.min(1, (value * scale - low * scale) / span))
    const gray =
      255 *
      (stretch === "asinh" ? Math.asinh(8 * light) / asinhDenominator : light)
    const index = i * 4
    image.data[index] = gray
    image.data[index + 1] = gray
    image.data[index + 2] = gray
    image.data[index + 3] = 255
  }
  context.putImageData(image, 0, 0)
}

export function ImageView({
  frame,
  messages: m,
  axes,
}: {
  frame: Frame
  messages: Messages
  axes: number[]
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [range, setRange] = useState(frame.auto)
  const [draft, setDraft] = useState(() => formatRange(frame.auto))
  const [stretch, setStretch] = useState<Stretch>("asinh")
  const [fit, setFit] = useState(true)
  const [invalid, setInvalid] = useState(false)

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const pending = requestAnimationFrame(() =>
      drawImage(element, frame, range, stretch)
    )
    return () => cancelAnimationFrame(pending)
  }, [frame, range, stretch])

  function useRange(next: Range) {
    setDraft(formatRange(next))
    setRange(next)
    setInvalid(false)
  }

  function applyDraft() {
    const low = Number(draft[0])
    const high = Number(draft[1])
    if (
      draft.every(Boolean) &&
      Number.isFinite(low) &&
      Number.isFinite(high) &&
      low < high
    ) {
      setRange([low, high])
      setInvalid(false)
    } else if (draft[0] !== String(range[0]) || draft[1] !== String(range[1])) {
      setInvalid(true)
    }
  }

  return (
    <>
      <div className="order-last flex shrink-0 flex-wrap items-end gap-x-2 gap-y-2 border-t px-3 py-2 sm:order-none sm:border-t-0 sm:border-b">
        <div className="grid w-full grid-cols-3 items-end gap-2 sm:w-auto sm:grid-cols-[auto_8rem_8rem]">
          <label className="grid min-w-0 gap-1 text-xs">
            {m.stretch}
            <select
              className="h-8 min-w-0 rounded-md border bg-background px-2 text-sm"
              value={stretch}
              onChange={(event) => setStretch(event.target.value as Stretch)}
            >
              <option value="asinh">{m.asinh}</option>
              <option value="linear">{m.linear}</option>
            </select>
          </label>
          {[m.black, m.white].map((label, index) => (
            <label key={index} className="grid min-w-0 shrink gap-1 text-xs">
              {label}
              <input
                type="number"
                step="any"
                value={draft[index]}
                aria-invalid={invalid || undefined}
                dir="ltr"
                className="h-8 w-full rounded-md border bg-background px-2 text-sm tabular-nums aria-invalid:border-destructive sm:w-32"
                onChange={(event) => {
                  const value = event.target.value
                  setDraft(index === 0 ? [value, draft[1]] : [draft[0], value])
                  setInvalid(false)
                }}
                onBlur={applyDraft}
                onKeyDown={(event) => {
                  if (event.key === "Enter") applyDraft()
                }}
              />
            </label>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => useRange(frame.auto)}
          >
            {m.auto}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => useRange(frame.full)}
          >
            {m.full}
          </Button>
        </div>
        <div className="ms-auto flex">
          <DocumentIconButton
            label={m.fit}
            aria-pressed={fit}
            className="aria-pressed:bg-accent"
            onClick={() => setFit(true)}
          >
            <Maximize2 aria-hidden="true" />
          </DocumentIconButton>
          <DocumentIconButton
            label={m.actual}
            aria-pressed={!fit}
            className="aria-pressed:bg-accent"
            onClick={() => setFit(false)}
          >
            <ScanLine aria-hidden="true" />
          </DocumentIconButton>
        </div>
        {invalid && (
          <p role="alert" className="w-full text-xs text-destructive">
            {m.rangeError}
          </p>
        )}
      </div>
      <div
        role="region"
        aria-label={m.image}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- A large image scrolls using the keyboard.
        tabIndex={0}
        dir="ltr"
        className="min-h-36 flex-1 overflow-auto overscroll-contain bg-neutral-950"
      >
        <div
          className="flex min-h-full min-w-full items-center justify-center"
          style={
            fit
              ? { width: "100%", height: "100%" }
              : { width: "max-content", height: "max-content" }
          }
        >
          <canvas
            ref={canvas}
            role="img"
            aria-label={m.image}
            width={frame.width}
            height={frame.height}
            className={fit ? "h-full w-full object-contain" : "max-w-none"}
          />
        </div>
      </div>
      {(frame.width !== axes[0] || frame.height !== axes[1]) && (
        <p className="shrink-0 border-t px-3 py-2 text-xs text-muted-foreground">
          {m.reduced
            .replace("{width}", String(frame.width))
            .replace("{height}", String(frame.height))}
        </p>
      )}
    </>
  )
}
