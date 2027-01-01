import { useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  defaults,
  denominators,
  common,
  radius,
  stroke,
  fontSize,
  layout,
} from "./core/circles"
import type english from "./messages/en.json"

const presets = { common, all: denominators, clear: [] }
const action = "h-auto min-h-11 whitespace-normal"

export default function PrintableFractionCircles({
  messages: m,
  title,
}: {
  messages: typeof english
  title: string
}) {
  const [settings, set] = useState(defaults)
  const { selected, paper } = settings
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const busy = status === "busy"
  const sheet = layout(settings)
  function update(changes: Partial<typeof defaults>) {
    set({ ...settings, ...changes })
    setStatus("ready")
  }
  async function download() {
    setStatus("busy")
    try {
      const { createPdf } = await import("./core/pdf")
      const bytes = await createPdf(sheet, title)
      const parts = sheet.pages
        .flat()
        .map((c) => c.n)
        .join("-")
      const labels = settings.labels ? "labeled" : "blank"
      const color = settings.color ? "color" : "bw"
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        `fraction-circles-${parts}-${labels}-${color}-${paper}.pdf`
      )
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div
      data-tool="printable-fraction-circles"
      className="grid min-w-0 items-start gap-5 wrap-anywhere md:grid-cols-[minmax(19rem,2fr)_minmax(0,3fr)]"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset
          disabled={status === "loading" || busy}
          className="grid min-w-0 gap-4"
        >
          <fieldset className="grid min-w-0 gap-3">
            <legend className="mb-1 text-sm font-medium">{m.parts}</legend>
            <p className="text-sm text-muted-foreground">{m.hint}</p>
            <div className="grid grid-cols-6 gap-1.5" dir="ltr">
              {denominators.map((n) => {
                const on = selected.includes(n)
                return (
                  <Button
                    key={n}
                    className="h-10 min-w-0 px-0 tabular-nums forced-colors:focus-visible:outline forced-colors:aria-pressed:border-4 forced-colors:aria-pressed:border-double"
                    variant={on ? "default" : "outline"}
                    aria-pressed={on}
                    onClick={() =>
                      update({
                        selected: on
                          ? selected.filter((v) => v !== n)
                          : [...selected, n],
                      })
                    }
                  >
                    {n}
                  </Button>
                )
              })}
            </div>
            <div className="flex flex-wrap gap-2">
              {(["common", "all", "clear"] as const).map((key) => (
                <Button
                  key={key}
                  variant="outline"
                  className={action}
                  onClick={() => update({ selected: presets[key] })}
                >
                  {m[key]}
                </Button>
              ))}
            </div>
            {!selected.length && (
              <p role="alert" className="text-sm text-destructive">
                {m.empty}
              </p>
            )}
          </fieldset>
          <div className="grid border-t pt-2">
            {(["labels", "color", "repeat"] as const).map((option) => (
              <label
                key={option}
                className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium"
              >
                <input
                  type="checkbox"
                  className="size-5 shrink-0 accent-primary"
                  checked={settings[option]}
                  onChange={(e) => update({ [option]: e.target.checked })}
                />
                {m[option]}
              </label>
            ))}
          </div>
          <label className="flex items-center justify-between gap-3 text-sm font-medium">
            {m.paper}
            <select
              className="h-11 max-w-[60%] min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
              value={paper}
              onChange={(e) => update({ paper: e.target.value })}
            >
              <option value="A4">A4</option>
              <option value="Letter">{m.letter}</option>
            </select>
          </label>
        </fieldset>
        <Button
          className={
            action + " aria-busy:opacity-60 forced-colors:focus-visible:outline"
          }
          disabled={!selected.length || status === "loading"}
          aria-busy={busy}
          aria-disabled={busy}
          onClick={busy ? undefined : download}
        >
          <Download />
          {m.download}
        </Button>
        {status === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.scale}</p>
      </div>
      {selected.length > 0 && (
        <section
          aria-label={m.preview}
          className="grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-3 sm:p-5"
        >
          {sheet.pages.map((page, index) => (
            <div key={index} className="grid gap-2">
              <h2 className="flex items-center justify-between gap-2 text-sm font-medium">
                {m.preview}
                {sheet.pages.length > 1 && (
                  <span dir="ltr">
                    {index + 1} / {sheet.pages.length}
                  </span>
                )}
              </h2>
              <svg
                role="img"
                aria-label={page
                  .map(({ n }) =>
                    n === 1 ? m.whole : m.circle.replace("{n}", String(n))
                  )
                  .join(", ")}
                direction="ltr"
                className="mx-auto block w-full max-w-96 bg-white shadow-sm"
                viewBox={`0 0 ${sheet.width} ${sheet.height}`}
              >
                {page.map(({ x, y, lines, texts, fill }, i) => (
                  <g key={i}>
                    <g stroke="black" strokeWidth={stroke}>
                      <circle
                        cx={x}
                        cy={y}
                        r={radius}
                        fill={fill ? `rgb(${fill.join(",")})` : "none"}
                      />
                      {/* Normalize trigonometric rounding across server and browser SVG output. */}
                      {lines.map(([x1, y1, x2, y2], j) => (
                        <line
                          key={j}
                          x1={x1.toFixed(4)}
                          x2={x2.toFixed(4)}
                          y1={y1.toFixed(4)}
                          y2={y2.toFixed(4)}
                        />
                      ))}
                    </g>
                    <g
                      fill="black"
                      fontFamily="Arial, sans-serif"
                      fontSize={fontSize}
                      textAnchor="middle"
                    >
                      {texts.map((t, j) => (
                        <text key={j} x={t.x.toFixed(4)} y={t.y.toFixed(4)}>
                          {t.text}
                        </text>
                      ))}
                    </g>
                  </g>
                ))}
              </svg>
            </div>
          ))}
        </section>
      )}
    </div>
  )
}
