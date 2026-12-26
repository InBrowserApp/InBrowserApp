import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  dotRadius,
  initial,
  labelSize,
  layout,
  spans,
  type Settings,
} from "./core/layout"
import type English from "./messages/en.json"

export default function BlankGuitarDiagrams({
  messages: m,
  title,
}: {
  messages: typeof English
  title: string
}) {
  const id = useId()
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const { frets: initialChordFrets, ...defaults } = initial
  const [settings, set] = useState(defaults)
  const [fretsByStyle, setFrets] = useState({
    chords: initialChordFrets,
    neck: 12,
  })
  const { paper, style, strings, left } = settings
  const frets = fretsByStyle[style]
  const lastStart = 25 - frets
  const start = Math.min(settings.start, lastStart)
  const page = layout({ ...settings, start, frets })
  const busy = status === "busy"
  const guide =
    style === "chords"
      ? left
        ? m.leftGuide
        : m.rightGuide
      : !start
        ? m.unmarkedGuide
        : left
          ? m.mirrorGuide
          : m.neckGuide

  type Choice = Exclude<keyof Settings, "left" | "numbers">
  function optionLabel(v: Settings[Choice]) {
    if (typeof v === "number") return v || m.any
    return v === "a4" ? "A4" : m[v]
  }
  function select<K extends Choice>(
    key: K,
    value: Settings[K],
    options: Settings[K][]
  ) {
    return (
      <div className="grid min-w-0 content-end gap-2">
        <Label className="leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <select
          id={id + key}
          value={value}
          className="min-h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring sm:text-sm dark:scheme-dark"
          onChange={(event) => {
            const next = options[event.currentTarget.selectedIndex]!
            if (key === "frets") setFrets({ ...fretsByStyle, [style]: next })
            else set({ ...settings, [key]: next })
            setStatus("ready")
          }}
        >
          {options.map((v) => (
            <option key={v} value={v} dir="auto">
              {optionLabel(v)}
            </option>
          ))}
        </select>
      </div>
    )
  }
  async function download() {
    setStatus("busy")
    try {
      const { createWorksheet } = await import("./core/pdf")
      const bytes = await createWorksheet(page, title)
      const range = start
        ? `frets-${start}-${start + frets - 1}`
        : `${frets}f-unmarked`
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        `guitar-${style}-${strings}s-${range}-${left ? "left" : "right"}-${paper}.pdf`
      )
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(16rem,2fr)_3fr]">
      <fieldset
        disabled={busy || status === "loading"}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <h2 className="font-medium">{m.settings}</h2>
        {select("style", style, ["chords", "neck"])}
        <div className="grid grid-cols-2 gap-3">
          {select("strings", strings, [4, 5, 6, 7, 8])}
          {select("frets", frets, spans[style])}
        </div>
        {select(
          "start",
          start,
          Array.from({ length: lastStart + 1 }, (_, i) => i)
        )}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-3">
          {select("paper", paper, ["a4", "letter"])}
          {select("size", settings.size, ["large", "compact"])}
        </div>
        <div>
          {(["left", "numbers"] as const).map((key) => (
            <label
              key={key}
              className="flex min-h-10 items-center gap-3 text-sm"
            >
              <input
                type="checkbox"
                checked={settings[key]}
                className="size-4 shrink-0 accent-primary"
                onChange={(e) => {
                  set({ ...settings, [key]: e.currentTarget.checked })
                  setStatus("ready")
                }}
              />
              {m[key]}
            </label>
          ))}
        </div>
        <div
          aria-live="polite"
          className="flex items-center justify-between gap-2 border-t pt-3 text-sm"
        >
          {m.count}
          <strong className="text-xl">{page.count}</strong>
        </div>
        <Button
          className="h-auto min-h-11 w-full whitespace-normal"
          onClick={download}
        >
          <Download />
          {busy ? m.preparing : m.download}
        </Button>
        {status === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
      </fieldset>
      <section className="grid min-w-0 justify-items-center gap-3 rounded-xl border bg-muted/40 p-3 sm:p-4">
        <h2 className="justify-self-start font-medium">{m.preview}</h2>
        <svg
          role="img"
          aria-label={m.preview}
          direction="ltr"
          viewBox={`0 0 ${page.width} ${page.height}`}
          className="max-h-[34rem] max-w-full bg-white shadow-sm"
          fill="#525252"
        >
          {page.lines.map(({ weight, ...line }, i) => (
            <line key={i} {...line} stroke="#525252" strokeWidth={weight} />
          ))}
          {page.dots.map(({ x, y }, i) => (
            <circle key={i} cx={x} cy={y} r={dotRadius} />
          ))}
          {page.labels.map(({ x, y, text }, i) => (
            <text
              key={i}
              x={x}
              y={y}
              fontSize={labelSize}
              textAnchor="middle"
              fontFamily="Arial, sans-serif"
            >
              {text}
            </text>
          ))}
        </svg>
        <p className="text-sm text-muted-foreground">{guide}</p>
      </section>
    </div>
  )
}
