import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { layout, defaults, type Settings } from "./core/layout"
import type English from "./messages/en.json"

export default function StaffPaperGenerator({
  messages: m,
  lang,
  title,
}: {
  messages: typeof English
  lang: string
  title: string
}) {
  const id = useId()
  const [settings, setSettings] = useState<Settings>(defaults)
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const page = layout(settings)
  const { width, height, lines, symbols, scale, weight, count } = page
  const busy = status === "busy"
  const options = {
    paper: [
      ["a4", "A4"],
      ["letter", m.letter],
    ],
    style: (["plain", "treble", "bass", "piano", "tab"] as const).map(
      (value) => [value, m[value]]
    ),
    spacing: [1.5, 2, 3].map((n) => [
      String(n),
      n.toLocaleString(lang) + " " + m.mm,
    ]),
    bars: [
      ["0", m.none],
      ...[2, 3, 4, 6, 8].map((n) => [String(n), n.toLocaleString(lang)]),
    ],
  }
  async function download() {
    setStatus("busy")
    try {
      const { createPaper } = await import("./core/pdf")
      const bytes = await createPaper(page, title)
      const { paper, style, spacing, bars } = settings
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        `staff-paper-${paper}-${style}-${spacing}mm-${bars}.pdf`
      )
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(16rem,2fr)_3fr]">
      <fieldset
        disabled={status === "loading" || busy}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        {(Object.keys(options) as (keyof Settings)[]).map((key) => (
          <div key={key} className="grid min-w-0 gap-2">
            <Label htmlFor={id + key}>{m[key]}</Label>
            <select
              id={id + key}
              name={key}
              value={settings[key]}
              className="min-h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring sm:text-sm dark:scheme-dark"
              onChange={(event) => {
                setSettings({ ...settings, [key]: event.currentTarget.value })
                setStatus("ready")
              }}
            >
              {options[key].map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        ))}
        <div className="flex justify-between gap-3 text-sm" role="status">
          <span>{m.rows}</span>
          <strong>{count.toLocaleString(lang)}</strong>
        </div>
        <Button
          type="button"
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
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <div className="flex justify-center rounded-xl border bg-muted/40 p-4">
        <svg
          role="img"
          aria-label={[
            m.preview,
            m[settings.style],
            settings.paper === "a4" ? "A4" : m.letter,
            Number(settings.spacing).toLocaleString(lang) + " " + m.mm,
          ].join(" · ")}
          viewBox={`0 0 ${width} ${height}`}
          className="max-h-[32rem] w-auto max-w-full bg-white shadow-sm"
        >
          {lines.map((line, index) => (
            <line key={index} {...line} stroke="black" strokeWidth={weight} />
          ))}
          {symbols.map(({ x, y, path }, i) => (
            <path
              key={i}
              d={path}
              fill="black"
              transform={`translate(${x} ${y}) scale(${scale})`}
            />
          ))}
        </svg>
      </div>
    </div>
  )
}
