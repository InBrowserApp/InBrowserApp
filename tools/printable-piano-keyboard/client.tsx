import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { stroke, initial, layout, type Settings } from "./core/layout"
import type English from "./messages/en.json"

export default function PrintablePianoKeyboard({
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
  const { paper, octaves, labels, first, outline } = settings
  const firstOnly = first && labels !== "blank"
  const page = layout(settings)
  const busy = status === "busy"
  type Choice = "paper" | "octaves" | "labels"
  function optionLabel(v: Settings[Choice]) {
    if (typeof v === "number") return v
    return v === "a4" ? "A4" : m[v]
  }
  function select<K extends Choice>(key: K, options: Settings[K][]) {
    return (
      <div className="grid min-w-0 content-end gap-2">
        <Label className="leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <select
          disabled={busy}
          id={id + key}
          value={settings[key]}
          className="min-h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring sm:text-sm dark:scheme-dark"
          onChange={(event) => {
            const next = options[event.currentTarget.selectedIndex]!
            set({ ...settings, [key]: next })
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
    if (busy) return
    setStatus("busy")
    try {
      const { createWorksheet } = await import("./core/pdf")
      const bytes = await createWorksheet(page, title)
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        `piano-${octaves}oct-${labels}${firstOnly ? "-first" : ""}${outline ? "-outline" : ""}-${paper}.pdf`
      )
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(16rem,2fr)_3fr]">
      <fieldset
        disabled={status === "loading"}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <h2 className="font-medium">{m.settings}</h2>
        {select("octaves", [1, 2, 3])}
        {select("labels", ["blank", "white", "sharps", "flats"])}
        {select("paper", ["a4", "letter"])}
        <div>
          {(["first", "outline"] as const).map((key) => (
            <label
              key={key}
              className="flex min-h-10 items-center gap-3 text-sm has-disabled:opacity-50"
            >
              <input
                type="checkbox"
                disabled={busy || (key === "first" && labels === "blank")}
                checked={key === "first" ? firstOnly : outline}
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
          aria-disabled={busy}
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
          className="max-h-[40rem] max-w-full bg-white shadow-sm"
        >
          {page.lines.map(({ x1, x2, y }, i) => (
            <line
              key={i}
              x1={x1}
              x2={x2}
              y1={y}
              y2={y}
              stroke="#262626"
              strokeWidth={0.18}
            />
          ))}
          {page.keys.map(({ x, y, width, height, dark, label, font }, i) => (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={width}
                height={height}
                fill={dark ? "#262626" : "white"}
                stroke="#262626"
                strokeWidth={stroke}
              />
              {label && (
                <text
                  x={x + width / 2}
                  y={y + height - 3}
                  textAnchor="middle"
                  fontSize={font}
                  fontFamily="Arial, sans-serif"
                  fill={dark ? "white" : "#262626"}
                >
                  {label}
                </text>
              )}
            </g>
          ))}
        </svg>
        <p className="text-sm text-muted-foreground">{m.guide}</p>
      </section>
    </div>
  )
}
