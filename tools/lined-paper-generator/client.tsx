import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { layout, dash, spacing, type Settings } from "./core/layout"
import type English from "./messages/en.json"

export default function LinedPaperGenerator({
  messages: m,
  lang,
  title,
}: {
  messages: typeof English
  lang: string
  title: string
}) {
  const id = useId()
  const [settings, setSettings] = useState<Settings>({
    paper: "a4",
    style: "plain",
    spacing: "8",
    color: "blue",
  })
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const page = layout(settings)
  const { width, height, lines, count } = page
  const busy = status === "busy"
  const practice = settings.style === "practice"
  const mm = (n: number) =>
    n.toLocaleString(lang, { maximumFractionDigits: 2 }) + " " + m.mm
  const options = {
    paper: [
      ["a4", "A4"],
      ["letter", m.letter],
    ],
    style: (["plain", "left", "right", "practice"] as const).map((k) => [
      k,
      m[k],
    ]),
    spacing: Object.entries(spacing).map(([k, n]) => [
      k,
      k === "college" || k === "narrow" || k === "wide"
        ? m[k] + " (" + mm(n) + ")"
        : mm(n),
    ]),
    color: [
      ["blue", m.blue],
      ["gray", m.gray],
    ],
  }
  async function download() {
    setStatus("busy")
    try {
      const { createPaper } = await import("./core/pdf")
      const bytes = await createPaper(page, title)
      const { paper, style, spacing, color } = settings
      downloadBlob(
        new Blob([bytes], { type: "application/pdf" }),
        `lined-paper-${paper}-${style}-${spacing}-${color}.pdf`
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
            <Label htmlFor={id + key}>
              {key === "spacing" && practice ? m.band : m[key]}
            </Label>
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
          <span>{practice ? m.bands : m.lines}</span>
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
            mm(spacing[settings.spacing]),
            m[settings.color],
          ].join(" · ")}
          viewBox={`0 0 ${width} ${height}`}
          className="max-h-[32rem] w-auto max-w-full bg-white shadow-sm"
        >
          {/* Thicken the preview strokes so they stay visible at phone widths. */}
          {lines.map(({ ink, dashed, ...line }, index) => (
            <line
              key={index}
              {...line}
              stroke={`rgb(${ink.join(",")})`}
              strokeWidth={0.5}
              strokeDasharray={dashed ? dash.join(" ") : undefined}
            />
          ))}
        </svg>
      </div>
    </div>
  )
}
