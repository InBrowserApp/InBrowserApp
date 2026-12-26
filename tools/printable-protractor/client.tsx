import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { initial, layout, type Settings } from "./core/layout"
import type English from "./messages/en.json"

export default function PrintableProtractor({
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
  const [settings, set] = useState(initial)
  const page = layout(settings)
  const busy = status === "busy"
  const choices = {
    paper: { a4: "A4", letter: m.letter },
    shape: { half: m.half, full: m.full },
    diameter: { "120": "120 mm", "150": "150 mm", "180": "180 mm" },
    step: { "1": "1°", "5": "5°" },
  }
  function change(update: Partial<Settings>) {
    set({ ...settings, ...update })
    setStatus("ready")
  }
  async function download() {
    setStatus("busy")
    try {
      const { createProtractor } = await import("./core/pdf")
      const bytes = await createProtractor(page, title)
      const { paper, shape, diameter, step } = settings
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        `protractor-${shape === "full" ? 360 : 180}-${diameter}mm-${step}deg-${paper}.pdf`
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
        {(Object.keys(choices) as (keyof typeof choices)[]).map((key) => (
          <div key={key} className="grid gap-2">
            <Label className="leading-snug" htmlFor={id + key}>
              {m[key]}
            </Label>
            <select
              id={id + key}
              value={settings[key]}
              className="min-h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring sm:text-sm dark:scheme-dark"
              onChange={(event) => change({ [key]: event.currentTarget.value })}
            >
              {Object.entries(choices[key]).map(([value, label]) => (
                <option key={value} value={value} dir="auto">
                  {label}
                </option>
              ))}
            </select>
          </div>
        ))}
        <label className="flex min-h-10 items-center gap-3 text-sm has-disabled:text-muted-foreground">
          <input
            type="checkbox"
            checked={settings.fill && page.capacity > 1}
            disabled={page.capacity === 1}
            className="size-4 shrink-0 accent-primary"
            onChange={(e) => change({ fill: e.currentTarget.checked })}
          />
          {m.fill}
        </label>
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
        <p className="text-sm text-muted-foreground">{m.check}</p>
      </fieldset>
      <section className="grid min-w-0 justify-items-center gap-3 rounded-xl border bg-muted/40 p-3 sm:p-4">
        <h2 className="justify-self-start font-medium">{m.preview}</h2>
        <svg
          role="img"
          aria-label={m.preview}
          direction="ltr"
          viewBox={`0 0 ${page.width} ${page.height}`}
          className="max-h-[34rem] max-w-full bg-white shadow-sm"
        >
          {page.strokes.map(({ path, weight, dashed }, i) => (
            <path
              key={i}
              d={path}
              fill="none"
              stroke={dashed ? "#595959" : "black"}
              strokeDasharray={dashed ? "1.5 1" : undefined}
              strokeWidth={weight}
            />
          ))}
          {page.labels.map(({ x, y, text, inner, size }, i) => (
            <text
              key={i}
              x={x}
              y={y}
              fontSize={size}
              textAnchor="middle"
              fontWeight="bold"
              fontFamily="Arial, sans-serif"
              fill={inner ? "#595959" : "black"}
            >
              {text}
            </text>
          ))}
        </svg>
        <p className="text-sm text-muted-foreground">
          {settings.shape === "full" ? m.fullGuide : m.halfGuide}
        </p>
      </section>
    </div>
  )
}
