import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { CreditCard, Minus, Plus, RotateCcw } from "@workspace/ui/icons"
import { cardMM, inchMM, Scale } from "./scale"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function OnlineRuler({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const track = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [reference, setReference] = useState<number>()
  const [draft, setDraft] = useState<number>()
  const [position, setPosition] = useState(96)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry!.contentRect.width))
    )
    observer.observe(track.current!)
    return () => observer.disconnect()
  }, [])
  const referenceMM = reference ? cardMM : inchMM
  const pixels = reference ?? 96
  const scale = pixels / referenceMM
  const adjusting = draft !== undefined
  const x = Math.min(width, draft ?? position)
  // Below two pixels per millimeter the smallest marks are hard to distinguish.
  const tooShort = adjusting && x < Math.ceil(cardMM * 2)
  // Start with integer hundredths of a millimeter so half-step ties round
  // consistently in both metric units (120 CSS px gives exactly 31.75 mm).
  const hundredths = (x * (referenceMM * 100)) / pixels
  const tenths = Math.round(hundredths / 10)
  const number = useMemo(
    () => new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }),
    [lang]
  )
  const readings = adjusting
    ? [[String(x), "px"]]
    : [
        [number.format(tenths / 100), "cm"],
        [number.format(tenths / 10), "mm"],
        [number.format(hundredths / (inchMM * 100)), "in"],
      ]
  function move(next: number) {
    if (adjusting) setDraft(next)
    else setPosition(next)
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-48 flex-1 text-sm leading-relaxed">
          {adjusting ? m.align : reference ? m.calibrated : m.estimate}
        </p>
        <div className="flex flex-wrap gap-2">
          {adjusting ? (
            <>
              <Button variant="outline" onClick={() => setDraft(undefined)}>
                {m.cancel}
              </Button>
              <Button
                disabled={tooShort}
                onClick={() => {
                  setReference(x)
                  setPosition(x)
                  setDraft(undefined)
                }}
              >
                {m.apply}
              </Button>
            </>
          ) : (
            <>
              {reference && (
                <Button variant="ghost" onClick={() => setReference(undefined)}>
                  <RotateCcw />
                  {m.reset}
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => setDraft(Math.round(scale * cardMM))}
              >
                <CreditCard />
                {m.calibrate}
              </Button>
            </>
          )}
        </div>
      </div>
      <div
        dir="ltr"
        className="rounded-xl border bg-card pr-4 pl-10 select-none focus-within:ring-2 focus-within:ring-ring"
      >
        <div ref={track} className="relative h-[136px]">
          <div
            className="absolute inset-y-0 left-0 border-l border-sky-600 bg-sky-500/10 dark:border-sky-400"
            style={{ width: x }}
          />
          {adjusting ? (
            <div
              className="absolute inset-y-2 left-0 flex items-center justify-center rounded-md border-y border-dashed border-sky-600"
              style={{ width: x }}
            >
              <span className="absolute -left-5 text-sm">0</span>
              {!tooShort && (
                <CreditCard className="size-9 text-sky-600 dark:text-sky-400" />
              )}
            </div>
          ) : (
            <Scale width={width} scale={scale} />
          )}
          <div
            className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-sky-600 dark:bg-sky-400"
            style={{ left: x }}
          >
            <div className="absolute top-1/2 left-1/2 size-6 -translate-1/2 rounded-full border-4 border-card bg-sky-600 shadow-sm dark:bg-sky-400" />
          </div>
          <input
            type="range"
            min={0}
            max={width}
            value={x}
            aria-label={adjusting ? m.edge : m.marker}
            aria-valuetext={readings.map((pair) => pair.join(" ")).join(", ")}
            onChange={(e) => move(e.currentTarget.valueAsNumber)}
            className="absolute inset-y-0 -left-3 m-0 h-full w-[calc(100%+24px)] cursor-ew-resize touch-pan-y appearance-none opacity-0 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:border-0 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none"
          />
        </div>
      </div>
      <div dir="ltr" className="flex items-center justify-between gap-2">
        <Button
          variant="outline"
          size="icon"
          className="size-11 shrink-0"
          disabled={x === 0}
          aria-label={m.less}
          onClick={() => move(x - 1)}
        >
          <Minus />
        </Button>
        <output className="grid flex-1 auto-cols-fr grid-flow-col text-center text-base font-semibold tabular-nums sm:max-w-md sm:text-2xl">
          {readings.map(([value, unit]) => (
            <span key={unit}>
              {value}{" "}
              <span className="block text-sm font-normal text-muted-foreground sm:inline sm:text-lg">
                {unit}
              </span>
            </span>
          ))}
        </output>
        <Button
          variant="outline"
          size="icon"
          className="size-11 shrink-0"
          disabled={x === width}
          aria-label={m.more}
          onClick={() => move(x + 1)}
        >
          <Plus />
        </Button>
      </div>
      {tooShort && (
        <p role="alert" className="text-sm text-destructive">
          {m.short}
        </p>
      )}
      {!adjusting && (
        <p className="text-center text-sm text-muted-foreground">{m.measure}</p>
      )}
    </div>
  )
}
