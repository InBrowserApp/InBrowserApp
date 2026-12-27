import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { initial, layout, type Settings, type Sheet } from "./core/layout"
import type English from "./messages/en.json"

export default function PrintableCircleTemplates({
  messages: m,
  title,
  lang,
}: {
  messages: typeof English
  title: string
  lang: string
}) {
  const id = useId()
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const [settings, set] = useState(initial)
  const { paper, unit, value, center } = settings
  const { sheet, error, max, converted } = layout(settings, lang)
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 4,
  }).format
  const busy = status === "busy"
  function change(update: Partial<Settings>) {
    set({ ...settings, ...update })
    setStatus("ready")
  }
  async function download(sheet: Sheet) {
    setStatus("busy")
    try {
      const { createCircles } = await import("./core/pdf")
      const data = await createCircles(sheet, title)
      downloadBlob(
        new Blob([data], { type: "application/pdf" }),
        "circles-" +
          sheet.diameter +
          "mm-" +
          paper +
          "-" +
          settings.layout +
          (center ? "-centers" : "") +
          ".pdf"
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
        <div className="grid gap-2">
          <Label htmlFor={id + "paper"}>{m.paper}</Label>
          <select
            id={id + "paper"}
            value={paper}
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base sm:text-sm dark:scheme-dark"
            onChange={(e) =>
              change({ paper: e.target.value as Settings["paper"] })
            }
          >
            <option value="a4">A4</option>
            <option value="letter">{m.letter}</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {(["mm", "in"] as const).map((key) => (
            <div
              key={key}
              className="row-span-2 grid min-w-0 grid-rows-subgrid"
            >
              <Label htmlFor={id + key} className="block self-end leading-snug">
                {m.diameter} <bdi>({key})</bdi>
              </Label>
              <Input
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                className="h-11 min-w-0 tabular-nums md:text-base"
                id={id + key}
                name={key}
                value={
                  key === unit
                    ? value
                    : converted === undefined
                      ? ""
                      : fmt(converted)
                }
                aria-invalid={!!error && key === unit}
                aria-describedby={
                  id +
                  "hint" +
                  (error && key === unit ? " " + id + "error" : "")
                }
                onChange={(e) => change({ unit: key, value: e.target.value })}
              />
            </div>
          ))}
          {error && (
            <p
              role="alert"
              id={id + "error"}
              className="col-span-2 text-sm text-destructive"
            >
              {error === "invalid"
                ? m.invalid
                : m.range.replace("{max}", fmt(max))}
            </p>
          )}
          <p
            className="col-span-2 text-sm text-muted-foreground"
            id={id + "hint"}
          >
            {m.hint}
          </p>
        </div>
        <fieldset className="grid gap-1">
          <legend className="text-sm font-medium">{m.layout}</legend>
          {(["single", "grid", "staggered"] as const).map((key) => (
            <label
              key={key}
              className="flex min-h-10 items-center gap-3 text-sm"
            >
              <input
                type="radio"
                className="size-4 shrink-0 accent-primary"
                name={id + "layout"}
                checked={settings.layout === key}
                onChange={() => change({ layout: key })}
              />
              {m[key]}
            </label>
          ))}
        </fieldset>
        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={center}
            onChange={(e) => change({ center: e.target.checked })}
          />
          {m.center}
        </label>
        <div
          aria-live="polite"
          className="flex items-center justify-between gap-2 border-t pt-3 text-sm"
        >
          {m.count}
          <strong className="text-xl">
            {sheet ? fmt(sheet.circles.length) : "—"}
          </strong>
        </div>
        <Button
          disabled={!sheet}
          className="h-auto min-h-11 w-full whitespace-normal"
          onClick={sheet && (() => download(sheet))}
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
      {sheet && (
        <section className="grid min-w-0 justify-items-center gap-3 rounded-xl border bg-muted/40 p-3 sm:p-4">
          <h2 className="justify-self-start font-medium">{m.preview}</h2>
          <svg
            role="img"
            aria-label={m.preview}
            direction="ltr"
            viewBox={"0 0 " + sheet.width + " " + sheet.height}
            className="max-h-[36rem] w-full max-w-full bg-white shadow-sm"
            style={{
              maxWidth: (36 * sheet.width) / sheet.height + "rem",
              aspectRatio: sheet.width + "/" + sheet.height,
            }}
          >
            <g stroke="black" strokeWidth={0.85} fill="none">
              {sheet.circles.map(({ x, y }, i) => (
                <g key={i} transform={"translate(" + x + " " + y + ")"}>
                  <circle
                    vectorEffect="non-scaling-stroke"
                    r={sheet.diameter / 2}
                  />
                  {sheet.cross && (
                    <path vectorEffect="non-scaling-stroke" d={sheet.cross} />
                  )}
                </g>
              ))}
              <rect
                vectorEffect="non-scaling-stroke"
                x={10}
                y={sheet.squareY}
                width={20}
                height={20}
              />
            </g>
            <g fontFamily="Arial, sans-serif" fontSize={3.5} fill="black">
              <text x={20} y={sheet.height - 14.8} textAnchor="middle">
                20 mm
              </text>
              <text x={36} y={sheet.height - 14.8}>
                {"Ø " + sheet.diameter + " mm"}
              </text>
            </g>
          </svg>
        </section>
      )}
    </div>
  )
}
