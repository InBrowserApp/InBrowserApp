import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  initial,
  marks,
  measure,
  sheet,
  pageCount,
  type Settings,
} from "./core/tape"
import type English from "./messages/en.json"

export default function PrintableTapeMeasure({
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
  const [page, setPage] = useState(0)
  const { width, height, labels, strokes } = sheet(settings, page)
  const { length, unit, perStrip } = measure(settings.marks, settings.strips)
  const pages = pageCount(settings.strips)
  const busy = status === "busy"
  const choices = {
    paper: { a4: "A4", letter: m.letter },
    marks: Object.fromEntries(
      Object.entries(marks).map(([key, v]) => [key, v.name])
    ),
    strips: Object.fromEntries(
      Array.from({ length: 24 }, (_, i) => [
        i + 1,
        (i + 1) * perStrip + " " + unit,
      ])
    ),
  }
  function change(key: keyof Settings, value: string) {
    set(
      key === "strips"
        ? { ...settings, strips: Number(value) }
        : { ...settings, [key]: value }
    )
    setStatus("ready")
    setPage(0)
  }
  async function download() {
    setStatus("busy")
    try {
      const { createTape } = await import("./core/pdf")
      const bytes = await createTape(settings, title)
      const interval = marks[settings.marks].name
        .replace("/", "-")
        .replace(" ", "")
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        `tape-${length}${unit}-${interval}-${settings.paper}.pdf`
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
        {(["paper", "marks", "strips"] as const).map((key) => (
          <div key={key} className="grid gap-2">
            <Label className="leading-snug" htmlFor={id + key}>
              {key === "strips" ? m.length : m[key]}
            </Label>
            <select
              id={id + key}
              value={settings[key]}
              className="min-h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring sm:text-sm dark:scheme-dark"
              onChange={(event) => change(key, event.currentTarget.value)}
            >
              {Object.entries(choices[key]).map(([value, label]) => (
                <option
                  key={value}
                  value={value}
                  dir={key === "paper" ? "auto" : "ltr"}
                >
                  {label}
                </option>
              ))}
            </select>
          </div>
        ))}
        <dl aria-live="polite" className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted-foreground">{m.strips}</dt>
            <dd className="text-xl font-semibold">{settings.strips}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{m.pages}</dt>
            <dd className="text-xl font-semibold">{pages}</dd>
          </div>
        </dl>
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
        <p className="text-sm text-muted-foreground">{m.scale}</p>
      </fieldset>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/40 p-3 sm:p-4">
        <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.preview}</h2>
          {pages > 1 && (
            <div className="flex items-center gap-2">
              <Button
                aria-label={m.previous}
                size="icon"
                variant="outline"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft className="rtl:rotate-180" />
              </Button>
              <bdi
                dir="ltr"
                aria-live="polite"
                className="text-sm tabular-nums"
              >
                {page + 1} / {pages}
              </bdi>
              <Button
                aria-label={m.next}
                size="icon"
                variant="outline"
                disabled={page + 1 === pages}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            </div>
          )}
        </div>
        <svg
          role="img"
          aria-label={m.preview}
          direction="ltr"
          viewBox={`0 0 ${width} ${height}`}
          className="w-full bg-white shadow-sm"
          fill="black"
        >
          {strokes.map(({ path, weight, gray }, i) => (
            <path
              key={i}
              d={path}
              fill="none"
              stroke={gray ? "#858585" : "#000"}
              strokeWidth={weight}
            />
          ))}
          {labels.map(({ x, y, text, anchor, size }, i) => (
            <text
              key={i}
              x={x}
              y={y}
              fontSize={size}
              textAnchor={anchor}
              fontWeight="bold"
              fontFamily="Arial, sans-serif"
            >
              {text}
            </text>
          ))}
        </svg>
        <p className="text-sm text-muted-foreground">{m.join}</p>
      </section>
    </div>
  )
}
